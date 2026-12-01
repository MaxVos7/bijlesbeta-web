import type { H3Event } from 'h3'

/**
 * One PostHog event, sent from the server rather than the browser.
 *
 * For the conversions that must be counted whatever the visitor's browser
 * does. The browser events depend on a consent choice, on an ad blocker
 * letting `eu.i.posthog.com` through and on the page living long enough to
 * send — and a docent application that came in through the form left no
 * trace in PostHog at all. A server event depends on none of that: the route
 * that received the submission says so itself.
 *
 * What makes that acceptable without consent: nothing is read from or stored
 * on the visitor's device, the distinct id is a fresh random one per event
 * (so it identifies nobody and joins nothing), no person profile is made, and
 * the properties are only the shape of a submission — never a name, an
 * address or anything typed.
 *
 * Reports only from bijlesbeta.nl, judged by the request's own host, so a
 * staging deploy or a laptop logs the event instead. Never throws and never
 * holds up the response: the visitor's answer does not wait on analytics.
 */
export function captureServerEvent(event: H3Event, name: string, properties: Record<string, unknown>) {
  const { posthogCookielessKey, posthogApiHost } = useRuntimeConfig(event).public
  const host = getRequestHost(event, { xForwardedHost: true }).replace(/:\d+$/, '')
  const live = host === 'bijlesbeta.nl' || host === 'www.bijlesbeta.nl'

  const props = {
    ...properties,
    omgeving: live ? 'productie' : 'staging',
    bron: 'server',
    $process_person_profile: false,
    $host: host,
  }

  if (!live || !posthogCookielessKey) {
    console.info(`[posthog] ${name} (not sent from ${host})`, props)
    return
  }

  const send = $fetch(`${String(posthogApiHost).replace(/\/$/, '')}/i/v0/e/`, {
    method: 'POST',
    body: {
      api_key: posthogCookielessKey,
      event: name,
      distinct_id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      properties: props,
    },
    timeout: 5000,
  }).catch((error: unknown) => {
    console.error(`[posthog] ${name} not sent:`, error instanceof Error ? error.message : error)
  })

  // Kept alive past the response where the runtime offers it.
  ;(event as H3Event & { waitUntil?: (p: Promise<unknown>) => void }).waitUntil?.(send)
}
