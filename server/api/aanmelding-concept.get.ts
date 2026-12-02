/**
 * Hands a returning visitor their half-finished aanmelding back.
 *
 * The other half of `aanmelding-verder/[token].get.ts`: that route parked the
 * draft's token in a cookie, this one spends it. The wizard calls it once, on
 * arrival with `?verder=1`, and gets the answers it had saved, the step the
 * visitor had cleared, and the token to keep saving under — the same token the
 * wizard would have held had the visitor never left.
 *
 * The cookie is cleared whatever the outcome. It is a one-time hand-over, not
 * a session: a reload of the wizard afterwards starts empty, like any other.
 *
 * `draft: null` for a link that no longer leads anywhere (the aanmelding was
 * finished, or the office took it off the pile). Not an error: the visitor is
 * on the aanmeldformulier either way.
 */
export default defineEventHandler(async (event) => {
  rateLimit(event, { limit: 30 })

  setResponseHeader(event, 'Cache-Control', 'no-store')

  const token = getResumeToken(event)
  clearResumeToken(event)

  if (!token) return { draft: null }

  const draft = await fetchSignupDraft(event, token)

  return { draft }
})
