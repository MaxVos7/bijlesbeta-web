import type { H3Event } from 'h3'

/**
 * The draft a returning visitor is about to pick up, between the link they
 * followed and the wizard that loads it.
 *
 * The reminder's link carries the draft's token. That token is all it takes to
 * read the answers back, so it is kept out of every address a page is served
 * at: the link is an API route that parks the token here and redirects, and
 * the wizard asks for the draft by this cookie. httpOnly, and short-lived —
 * it only has to survive the redirect and one request.
 */
const RESUME_COOKIE = 'bb_aanmelding_verder'
const RESUME_MAX_AGE = 60 * 15

/** A draft token is the portal's UUID; anything else is not worth a request. */
export function isDraftToken(value: unknown): value is string {
  return typeof value === 'string'
    && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value)
}

export function setResumeToken(event: H3Event, token: string) {
  setCookie(event, RESUME_COOKIE, token, {
    httpOnly: true,
    // Off in dev only because `nuxt dev` serves plain http.
    secure: !import.meta.dev,
    sameSite: 'lax',
    path: '/api/aanmelding-concept',
    maxAge: RESUME_MAX_AGE,
  })
}

export function getResumeToken(event: H3Event) {
  const token = getCookie(event, RESUME_COOKIE)
  return isDraftToken(token) ? token : null
}

export function clearResumeToken(event: H3Event) {
  deleteCookie(event, RESUME_COOKIE, { path: '/api/aanmelding-concept' })
}
