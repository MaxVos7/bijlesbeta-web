import { actieGroningen as groningen } from './actie-groningen'
import { openingsactieUtrecht as opening } from './openingsactie-utrecht'
import type { Vak } from '../composables/useVak'

/**
 * `/bijles-in-utrecht` — the Utrecht campaign for the weeks before the
 * high season. Its copy and its section order are `/actie-groningen`'s, moved
 * to Utrecht; what it adds is the urgency: a handful of places left, and a
 * docent guaranteed for whoever signs up before the high season (January to
 * May) fills the roster. Only the lines that name the city or carry that
 * urgency are written here, so the rest can't drift from Groningen's.
 */

/** How many pupils we can still place in Utrecht. Shown all over the page. */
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

  /**
   * The drukte dashboard under the pain band: a "live" status for this month
   * and the expected drukte for the months after it, so the high season is
   * something the visitor can see coming rather than a claim in a sentence.
   *
   * It is live only in the sense that it follows the calendar: the status
   * reads this month's level off `expected`, and the count is `spotsLeft`,
   * which is set by hand. Keep that number honest.
   */
  drukte: {
    kicker: 'Drukte in Utrecht',
    title: 'Nu is er nog plek. Straks wordt het druk.',
    body: `Van ${highSeason} is het hoogseizoen. Rond de toetsweken en de examens wil iedereen tegelijk bijles en raken onze docenten vol. Meld je je nu aan, dan heb je al een docent voordat het druk wordt.`,
    live: 'Live',
    place: 'Utrecht',
    spots: { count: spotsLeft, label: 'plekken vrij' },
    chartTitle: 'Verwachte drukte',
    nowTag: 'Nu',
    /** From quiet to full; `expected` indexes into this, 1-based. */
    levels: ['Rustig', 'Normaal', 'Druk', 'Zeer druk'],
    /** The status line for this month, per level. */
    status: ['Nu rustig', 'Nu normaal', 'Nu druk', 'Nu zeer druk'],
    /**
     * The expected drukte per calendar month, January first, on the 1–4 scale
     * of `levels`: quiet over the holidays, full from January through the
     * exams in May.
     */
    expected: [3, 3, 4, 4, 4, 2, 1, 1, 2, 2, 2, 1],
    /** How many months the chart shows, this one included. */
    span: 6,
    months: ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'],
    monthsShort: ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'],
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

/**
 * The page as an ad for one subject sees it: `?vak=wiskunde` (or a bare
 * `?wiskunde`) puts that subject in every line that can carry it — the
 * banner, the badge, the hero, the pain band, the stappenplan, both forms'
 * kickers and the browser tab. The hero title narrows itself in
 * `UtrechtCampaign` through `highlightFor`.
 *
 * Left general on purpose: the reviews, which are real parents' words and
 * mostly about wiskunde; the price ladder, whose point is that every package
 * covers all three subjects; and the team and the features, which are about
 * us rather than the subject.
 *
 * The places are one pool, so "nog 6 plekken voor scheikunde" is true of
 * each subject on its own page.
 */
export function laatstePlekkenUtrechtFor(vak: Vak | null) {
  const page = laatstePlekkenUtrecht
  if (!vak) return page

  const subjectGuarantee = `Nu aanmelden: gegarandeerd een ${vak}docent`

  return {
    ...page,

    seoTitle: `Bijles ${vak} in Utrecht: nog ${spotsLeft} plekken`,
    seoDescription: `Bijles ${vak} in Utrecht, bij jou thuis door universitaire bèta-studenten. Nog ${spotsLeft} plekken: meld je nu aan en je bent zeker van een docent, vóór het hoogseizoen van ${highSeason}.`,

    banner: `Nog ${spotsLeft} plekken voor bijles ${vak} in Utrecht · meld je nu aan en je bent zeker van een docent`,
    headerSpots: `Nog ${spotsLeft} plekken voor ${vak}`,
    stickyBar: `Nog ${spotsLeft} plekken voor ${vak}`,

    hero: {
      ...page.hero,
      badge: `In Utrecht hebben we nog ${spotsLeft} plekken voor ${vak}`,
      body: `Bijles ${vak} op de middelbare school van docenten die de tijd nemen die er in de klas niet is. Zodat je kind niet alleen betere cijfers haalt, maar het ook écht snapt en er niet meer tegenop ziet.`,
      promises: [subjectGuarantee, ...page.hero.promises.slice(1)],
    },

    heroForm: {
      ...page.heroForm,
      kicker: `Gratis proefles ${vak} in Utrecht?`,
      spots: { ...page.heroForm.spots, after: ` plekken voor ${vak} in Utrecht` },
    },

    pain: {
      ...page.pain,
      title: `Je kind snapt ${vak} niet meer en ziet er steeds meer tegenop`,
      body: `In de ${vak}les is geen tijd om iets drie keer uit te leggen. Wie één keer de draad kwijt is, raakt bij elk volgend hoofdstuk verder achter. De cijfers zakken, het huiswerk wordt uitgesteld en ${vak} wordt iets om tegenop te zien.`,
    },

    drukte: {
      ...page.drukte,
      spots: { ...page.drukte.spots, label: `plekken vrij voor ${vak}` },
    },

    steps: {
      ...page.steps,
      items: page.steps.items.map((step, i) =>
        i === 1
          ? { ...step, body: `We gaan direct op zoek naar een ${vak}docent in Utrecht die goed bij jou past.` }
          : i === 3
            ? { ...step, body: `Kies je pakket en start met je bijlessen. Stap voor stap weer grip op ${vak}.` }
            : step,
      ),
    },

    trialCta: {
      ...page.trialCta,
      kicker: `Gratis proefles ${vak} in Utrecht?`,
      body: `${groningen.trialCta.body} We hebben in Utrecht nog ${spotsLeft} plekken voor ${vak}: meld je nu aan en je bent zeker van een docent, vóór het hoogseizoen van ${highSeason} begint.`,
      promises: [subjectGuarantee, ...page.trialCta.promises.slice(1)],
    },
  }
}
