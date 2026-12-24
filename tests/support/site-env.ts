/**
 * The environment a site under test runs in.
 *
 * Starts from every `NUXT_*` variable this shell happens to hold, blanked, so
 * a developer with the real portal key or SMTP password exported can still run
 * the tests without a single one of them reaching the process. Only addresses
 * on this machine are ever filled in.
 */
export function siteEnv(options: {
  port: number
  portalUrl?: string
  mailPort?: number
}): Record<string, string> {
  const inherited = Object.keys(process.env).filter(name => name.startsWith('NUXT_'))

  return {
    ...Object.fromEntries(inherited.map(name => [name, ''])),

    HOST: '127.0.0.1',
    PORT: String(options.port),
    NODE_ENV: 'production',

    NUXT_PORTAL_API_URL: options.portalUrl ?? '',
    NUXT_PORTAL_SECRET_KEY: options.portalUrl ? TEST_KEY : '',

    NUXT_MAIL_HOST: options.mailPort ? '127.0.0.1' : '',
    NUXT_MAIL_PORT: String(options.mailPort ?? ''),
    NUXT_MAIL_USER: '',
    NUXT_MAIL_PASSWORD: '',
    NUXT_MAIL_FROM: 'Test <site@example.test>',
    NUXT_OFFICE_EMAIL: OFFICE,
    NUXT_APPLICATIONS_EMAIL: APPLICATIONS,

    // The docenten roster is read from here while rendering. Nothing listens
    // on it, so the pages use the snapshot in the repo.
    NUXT_PUBLIC_PORTAL_URL: 'http://127.0.0.1:9',

    NUXT_PUBLIC_SITE_URL: 'http://127.0.0.1',
    NUXT_PUBLIC_GTM_ID: '',
    NUXT_PUBLIC_POSTHOG_KEY: '',
    NUXT_PUBLIC_POSTHOG_COOKIELESS_KEY: '',
    NUXT_DIAGNOSE_KEY: '',
  }
}

/** Not a credential: the fake portal is the only thing that ever sees it. */
export const TEST_KEY = 'test-key-for-the-fake-portal'

export const OFFICE = 'kantoor@example.test'
export const APPLICATIONS = 'sollicitaties@example.test'
