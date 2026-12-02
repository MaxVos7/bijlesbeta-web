/**
 * The link in the reminder a visitor gets when they left `/aanmelden` halfway
 * (the portal's `signup-drafts:remind`, by mail and by WhatsApp).
 *
 * It does one thing: moves the draft's token out of the address and into a
 * cookie, and sends the visitor on to the wizard. The token is what reads the
 * answers back, so it must not sit in the URL of a page — that is
 * `page_location` in GA4, `$current_url` in PostHog and every ad tag on
 * `/aanmelden/`. This route serves no page and runs no script, so nothing
 * sees it but the access log.
 *
 * Under `/api/` on purpose: the trailing-slash middleware leaves that prefix
 * alone, and a 301 on this address would be cached by the browser with the
 * token in it.
 *
 * Nothing is checked here beyond the token's shape. Whether the draft still
 * exists is the wizard's question (`aanmelding-concept.get.ts`), and the
 * answer to a dead link is the same as to a live one: the aanmeldformulier.
 */
export default defineEventHandler((event) => {
  rateLimit(event, { limit: 30 })

  const token = getRouterParam(event, 'token')

  if (isDraftToken(token)) setResumeToken(event, token)

  setResponseHeader(event, 'Cache-Control', 'no-store')
  setResponseHeader(event, 'Referrer-Policy', 'no-referrer')

  return sendRedirect(event, '/aanmelden/?verder=1', 302)
})
