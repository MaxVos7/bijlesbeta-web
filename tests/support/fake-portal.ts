import { createServer, type Server } from 'node:http'
import type { AddressInfo } from 'node:net'

/** One request as the portal would have received it. */
export type PortalRequest = {
  method: string
  path: string
  key: string | undefined
  /** The raw body; `json` is null when it isn't JSON (the CV upload). */
  body: string
  json: Record<string, any> | null
}

/** What an endpoint does: answer, or accept the request and never reply. */
export type PortalAnswer = { status: number, body?: unknown, location?: string } | 'silence'

/**
 * A stand-in for the Laravel portal, on localhost.
 *
 * Every endpoint answers the way the real one does on success until a test
 * says otherwise with `on`.
 */
export class FakePortal {
  requests: PortalRequest[] = []
  private answers = new Map<string, PortalAnswer>()

  private constructor(private server: Server, readonly url: string) {}

  static async start(): Promise<FakePortal> {
    const server = createServer()
    await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve))
    const portal = new FakePortal(server, `http://127.0.0.1:${(server.address() as AddressInfo).port}`)

    server.on('request', (request, response) => {
      const chunks: Buffer[] = []
      request.on('data', chunk => chunks.push(chunk))
      request.on('end', () => {
        const body = Buffer.concat(chunks).toString('utf8')
        const path = (request.url ?? '').split('?')[0]!
        let json = null
        try { json = JSON.parse(body) } catch { /* multipart, or empty */ }

        portal.requests.push({
          method: request.method ?? '',
          path,
          key: request.headers['x-secret-key'] as string | undefined,
          body,
          json,
        })

        const answer = portal.answers.get(path) ?? DEFAULTS[path] ?? { status: 404 }
        if (answer === 'silence') return

        response.writeHead(answer.status, {
          'content-type': 'application/json',
          ...(answer.location ? { location: answer.location } : {}),
        })
        response.end(JSON.stringify(answer.body ?? {}))
      })
    })

    return portal
  }

  on(path: string, answer: PortalAnswer) {
    this.answers.set(path, answer)
  }

  /** The bodies posted to one endpoint, oldest first. */
  sentTo(path: string): PortalRequest[] {
    return this.requests.filter(request => request.path === path)
  }

  reset() {
    this.requests = []
    this.answers.clear()
  }

  async stop() {
    this.server.closeAllConnections()
    await new Promise(resolve => this.server.close(resolve))
  }
}

export const DRAFT_TOKEN = '11111111-2222-4333-8444-555555555555'
export const CV_URL = 'http://127.0.0.1/cv-in-the-fake-portal'

const DEFAULTS: Record<string, PortalAnswer> = {
  '/register-external-full': { status: 201, body: {} },
  '/register-external-contact': { status: 201, body: {} },
  '/register-external-applicant': { status: 201, body: {} },
  '/external-signup-draft': { status: 201, body: { token: DRAFT_TOKEN } },
  '/upload-external-resume': { status: 201, body: { url: CV_URL } },
  '/external-intake-slots': { status: 200, body: { data: [] } },
}
