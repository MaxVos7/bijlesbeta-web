import { spawn } from 'node:child_process'
import { createServer, type AddressInfo } from 'node:net'
import { test as base, type APIRequestContext } from '@playwright/test'
import { FakeMailbox } from './fake-mailbox'
import { FakePortal } from './fake-portal'
import { siteEnv } from './site-env'

/**
 * A site of its own per worker, wired to a fake portal and a fake mailbox.
 *
 * Both fakes live in this process, so a test can say what they do next and
 * read back exactly what they were sent.
 */
type World = { portal: FakePortal, mailbox: FakeMailbox, siteUrl: string }

export const test = base.extend<
  { portal: FakePortal, mailbox: FakeMailbox, api: APIRequestContext },
  { world: World }
>({
  world: [async ({}, use) => {
    const portal = await FakePortal.start()
    const mailbox = await FakeMailbox.start()
    const port = await freePort()
    const siteUrl = `http://127.0.0.1:${port}`

    const site = spawn(process.execPath, ['.output/server/index.mjs'], {
      // Not `process.env` with extras: the site gets nothing it wasn't given here.
      env: { PATH: process.env.PATH, ...siteEnv({ port, portalUrl: portal.url, mailPort: mailbox.port }) },
      stdio: ['ignore', 'pipe', 'pipe'],
    })
    let log = ''
    site.stdout.on('data', chunk => log += chunk)
    site.stderr.on('data', chunk => log += chunk)

    try {
      await answers(`${siteUrl}/robots.txt`, () => log)
      await use({ portal, mailbox, siteUrl })
    }
    finally {
      site.kill()
      await portal.stop()
      await mailbox.stop()
    }
  }, { scope: 'worker' }],

  portal: async ({ world }, use) => {
    world.portal.reset()
    await use(world.portal)
  },

  mailbox: async ({ world }, use) => {
    world.mailbox.reset()
    await use(world.mailbox)
  },

  // Each test is a visitor with an address of its own, so the per-visitor cap
  // on submissions never carries over from one test to the next.
  api: async ({ world, playwright, portal: _portal, mailbox: _mailbox }, use, testInfo) => {
    const visitor = `test-${testInfo.testId}-${testInfo.retry}-${testInfo.repeatEachIndex}`
    const api = await playwright.request.newContext({
      baseURL: world.siteUrl,
      extraHTTPHeaders: { 'x-forwarded-for': visitor },
      timeout: 60_000,
    })
    await use(api)
    await api.dispose()
  },
})

export { expect } from '@playwright/test'

async function freePort(): Promise<number> {
  const server = createServer()
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve))
  const { port } = server.address() as AddressInfo
  await new Promise(resolve => server.close(resolve))
  return port
}

async function answers(url: string, log: () => string) {
  for (let attempt = 0; attempt < 100; attempt++) {
    try {
      if ((await fetch(url)).ok) return
    }
    catch { /* not up yet */ }
    await new Promise(resolve => setTimeout(resolve, 200))
  }
  throw new Error(`The site did not start. Did you run \`npm run build\`?\n${log()}`)
}
