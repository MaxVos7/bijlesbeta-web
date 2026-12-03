import { actieGroningen as groningen } from './actie-groningen'
import { openingsactieUtrecht as opening } from './openingsactie-utrecht'

/**
 * `/laatste-plekken-utrecht` — the Utrecht campaign for the weeks before the
 * high season. Its copy and its section order are `/actie-groningen`'s, moved
 * to Utrecht; what it adds is the urgency: a handful of places left, and a
 * docent guaranteed for whoever signs up before the high season (January to
 * May) fills the roster. Only the lines that name the city or carry that
 * urgency are written here, so the rest can't drift from Groningen's.
 */

/** How many pupils we can still place in Utrecht. Shown in five places. */
export const spotsLeft = 6

/** The busy months, worded once. */
const highSeason = 'januari t/m mei'

/** The promise the campaign adds to Groningen's lists. */
const guarantee = 'Nu aanmelden: gegarandeerd een docent'

export const laatstePlekkenUtrecht = {
  ...groningen,

  seoTitle: `Bijles in Utrecht: nog ${spotsLeft} plekken`,
  seoDescription: `Bijles in wiskunde, natuurkunde en scheikunde in Utrecht, bij jou thuis door universitaire bèta-studenten. Nog ${spotsLeft} plekken: meld je nu aan en je bent zeker van een docent, vóór het hoogseizoen van ${highSeason}.`,

  /** Groningen's page has none of these three; they are this campaign's. */
  banner: `Nog ${spotsLeft} plekken in Utrecht · meld je nu aan en je bent zeker van een docent`,
  headerSpots: `Nog ${spotsLeft} plekken`,
  stickyBar: `Nog maar ${spotsLeft} plekken in Utrecht`,

  hero: {
    ...groningen.hero,
    badge: `In Utrecht hebben we nog ${spotsLeft} plekken`,
    promises: [guarantee, ...groningen.hero.promises],
  },

  heroForm: {
    kicker: 'Gratis proefles in Utrecht?',
    title: groningen.heroForm.title,
    body: `${groningen.heroForm.body} Meld je nu aan en je bent zeker van een docent, ook in het hoogseizoen van ${highSeason}.`,
    /** Split so the count can take its own colour, like a live counter. */
    spots: { before: 'Nog ', count: spotsLeft, after: ' plekken beschikbaar in Utrecht' },
  },

  steps: {
    ...groningen.steps,
    items: groningen.steps.items.map((step) => ({ ...step, body: step.body.replace('Groningen', 'Utrecht') })),
  },

  /** Groningen's history, told from Utrecht. */
  team: opening.team,

  trialCta: {
    ...groningen.trialCta,
    kicker: 'Gratis proefles in Utrecht?',
    body: `${groningen.trialCta.body} We hebben in Utrecht nog ${spotsLeft} plekken: meld je nu aan en je bent zeker van een docent, vóór het hoogseizoen van ${highSeason} begint.`,
    promises: [guarantee, ...groningen.trialCta.promises],
  },

  faqs: [
    {
      question: `Waarom zijn er nog maar ${spotsLeft} plekken in Utrecht?`,
      lead: 'Omdat elke leerling een eigen docent krijgt.',
      answer: `We nemen alleen leerlingen aan voor wie we een passende docent hebben. Op dit moment is er in Utrecht ruimte voor ${spotsLeft} nieuwe leerlingen.`,
    },
    {
      question: 'Krijg ik zeker een docent als ik me nu aanmeld?',
      lead: 'Ja!',
      answer: `Meld je je nu aan, dan ben je zeker van een docent. Van ${highSeason} is het hoogseizoen en raken onze docenten vol; dan kunnen we dat niet meer garanderen.`,
    },
    // Groningen's second question promises docenten on short notice, which
    // this page's own two questions replace.
    groningen.faqs[0],
    ...groningen.faqs.slice(2),
  ],
} as const
