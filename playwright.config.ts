import { defineConfig, devices } from '@playwright/test'
import { siteEnv } from './tests/support/site-env'

/*
  The form tests. See `tests/README.md` (Dutch) for what they cover.

  They run against the production build, so build first:

      npm run build && npm test

  Nothing here can reach the real portal, a real mailbox or a real visitor
  statistic: `siteEnv` blanks every credential, the browser tests answer
  `/api/` themselves, and the server tests bring their own portal and mail
  server on localhost.
*/
const port = Number(process.env.TEST_PORT) || 4178
const baseURL = `http://127.0.0.1:${port}`

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: 2,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : [['list']],
  use: {
    baseURL,
    locale: 'nl-NL',
    timezoneId: 'Europe/Amsterdam',
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'telefoon', testDir: './tests/browser', use: { ...devices['Pixel 7'] } },
    { name: 'computer', testDir: './tests/browser', use: { ...devices['Desktop Chrome'] } },
    // Plain HTTP against the routes; no browser involved.
    { name: 'server', testDir: './tests/server' },
  ],
  webServer: {
    command: 'node .output/server/index.mjs',
    url: `${baseURL}/robots.txt`,
    env: siteEnv({ port }),
    // Never somebody's own running site: that one may hold real keys.
    reuseExistingServer: false,
    timeout: 60_000,
  },
})
