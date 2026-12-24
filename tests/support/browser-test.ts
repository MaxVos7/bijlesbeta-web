import { test as base, expect, type Page, type Request, type Route } from '@playwright/test'

/** What an API route answers with; `silence` is a request that hangs. */
type Answer = { status?: number, json?: unknown } | 'silence' | 'unreachable'

/**
 * The site's own `/api/`, answered by the test instead of by the server.
 *
 * No form in a browser test ever reaches a route: whatever isn't answered here
 * is cut off and fails the test, and so does nothing leave for another host —
 * no analytics, no address lookup, no portal.
 */
export class FakeApi {
  requests: { path: string, method: string, request: Request }[] = []
  unexpected: string[] = []
  private answers = new Map<string, Answer>()

  constructor(private page: Page, private origin: string) {}

  async install() {
    await this.page.route('**/*', async (route: Route) => {
      const request = route.request()
      const url = new URL(request.url())

      if (url.origin !== this.origin) return route.abort()
      if (!url.pathname.startsWith('/api/')) return route.continue()

      this.requests.push({ path: url.pathname, method: request.method(), request })
      const answer = this.answers.get(url.pathname)

      if (!answer) {
        this.unexpected.push(`${request.method()} ${url.pathname}`)
        return route.abort()
      }
      if (answer === 'silence') return
      if (answer === 'unreachable') return route.abort()
      return route.fulfill({ status: answer.status ?? 200, json: answer.json })
    })
  }

  on(path: string, answer: Answer) {
    this.answers.set(path, answer)
  }

  sentTo(path: string) {
    return this.requests.filter(request => request.path === path)
  }

  /** The JSON bodies posted to one route, oldest first. */
  bodies(path: string): Record<string, any>[] {
    return this.sentTo(path).map(({ request }) => request.postDataJSON())
  }
}

export const test = base.extend<{ api: FakeApi }>({
  api: async ({ page, baseURL }, use) => {
    const api = new FakeApi(page, new URL(baseURL!).origin)
    await api.install()

    const crashes: string[] = []
    page.on('pageerror', error => crashes.push(error.message))

    await use(api)

    expect(api.unexpected, 'requests to /api/ this test did not expect').toEqual([])
    expect(crashes, 'JavaScript errors on the page').toEqual([])
  },
})

export { expect }

/** Opens a page the way a visitor finds it: running, cookie question answered. */
export async function open(page: Page, path: string) {
  await page.goto(path)
  // Until Nuxt has taken over the server's HTML, typing is undone and a button
  // submits nothing.
  await page.waitForFunction(() => {
    const nuxt = (window as any).useNuxtApp?.()
    return nuxt && nuxt.isHydrating === false
  })
  await page.getByRole('button', { name: 'Alle cookies weigeren' }).click()
  await expect(page.getByRole('dialog')).toBeHidden()
}
