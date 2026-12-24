import { tutors as snapshot } from '~/data/tutors'

/**
 * A docent who left still has an indexed profile URL.
 *
 * The roster is live (`server/utils/tutors.ts`), so a docent the office hides
 * in the portal drops out and `/docenten/<slug>/` turns into a 404. Four of
 * those were still getting impressions and clicks from Google in December
 * 2026 (docs/SEO.md). A profile that existed gets a 301 to the page that
 * lists the docenten instead; a slug that never existed keeps its 404.
 *
 * "Existed" is read off the snapshot in `app/data/tutors.ts`, which carries
 * every profile bijlesbeta.nl ever had indexed. The live roster is asked
 * first, so a docent who comes back gets their page back with no change here.
 *
 * Runs before `trailing-slash.ts` (alphabetical) and answers both forms of
 * the URL, so the old address resolves in one hop.
 */
const PROFILE = /^\/docenten\/([^/]+)\/?$/

export default defineEventHandler(async (event) => {
  const match = PROFILE.exec(getRequestURL(event).pathname)
  if (!match) return

  const slug = match[1]!
  if (!snapshot.some((tutor) => tutor.slug === slug)) return
  if (await getTutor(slug)) return

  return sendRedirect(event, '/over-ons/onze-docenten/', 301)
})
