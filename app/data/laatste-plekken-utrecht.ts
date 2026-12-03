import { actieGroningen } from './actie-groningen'
import { openingsactieUtrecht as opening } from './openingsactie-utrecht'

const ladder = actieGroningen.priceLadder

/**
 * `/laatste-plekken-utrecht` — the Utrecht campaign for the weeks before the
 * high season. It runs the opening campaign's page (`UtrechtCampaign`) and
 * shares everything that isn't about the offer with it: the pain band, the
 * reviews, the feature cards and the team block.
 *
 * The offer here is not a discount but a place: there are a handful of spots
 * left in Utrecht, and whoever signs up now is sure of a docent before the
 * high season (January to May) fills the roster.
 */

/** How many pupils we can still place in Utrecht. Shown in six places. */
export const spotsLeft = 6

/** The busy months, worded once. */
const highSeason = 'januari t/m mei'

export const laatstePlekkenUtrecht = {
  ...opening,

  seoTitle: `Nog ${spotsLeft} plekken voor bijles in Utrecht`,
  seoDescription: `We hebben nog ${spotsLeft} plekken voor bijles wiskunde, natuurkunde en scheikunde in Utrecht. Meld je nu aan en je bent zeker van een docent, vóór het hoogseizoen van ${highSeason}.`,

  ctaLabel: 'Plek claimen',

  banner: `Nog ${spotsLeft} plekken in Utrecht · meld je nu aan en je bent zeker van een docent`,
  headerSpots: `Nog ${spotsLeft} plekken`,
  stickyBar: `Nog maar ${spotsLeft} plekken in Utrecht`,

  hero: {
    badge: 'Nu aanmelden = zeker een docent',
    title: {
      ...opening.hero.title,
      before: `Nog ${spotsLeft} plekken in Utrecht voor bijles `,
    },
    body: `Van ${highSeason} is het hoogseizoen: de toetsweken en eindexamens komen eraan en onze docenten in Utrecht raken vol. Meld je nu aan, dan heeft je kind een eigen docent voordat de drukte begint.`,
    promises: [
      'Nu aanmelden: gegarandeerd een docent',
      'Gratis proefles, altijd 100% vrijblijvend',
      'Bij jou thuis, door universitaire bèta-studenten',
    ],
  },

  heroForm: {
    kicker: 'Bijles in Utrecht?',
    title: 'Claim je plek en je gratis proefles.',
    body: `Meld je nu aan en je bent zeker van een docent, ook als het straks druk is. Je begint met een gratis proefles en zit nergens aan vast.`,
    spots: { before: 'Nog ', count: spotsLeft, after: ' plekken beschikbaar in Utrecht' },
  },

  pain: {
    ...opening.pain,
    turnTitle: 'Wacht niet tot de toetsweek.',
    turnBody: `Hoe eerder je kind de draad weer oppakt, hoe kleiner de achterstand. En wie nu begint, heeft al een vaste docent wanneer in ${highSeason} iedereen er een zoekt.`,
  },

  steps: {
    ...opening.steps,
    items: [
      {
        icon: '/img/stappen/stap-1-aanmelden.svg',
        title: 'Stap 1: Aanmelden',
        body: `Meld je aan via het formulier en claim een van de ${spotsLeft} plekken in Utrecht.`,
      },
      {
        icon: '/img/stappen/stap-2-match.svg',
        title: 'Stap 2: Match',
        body: 'We gaan direct op zoek naar een docent in Utrecht die goed bij jou past. Je plek staat vast.',
      },
      {
        icon: '/img/stappen/stap-3-proefles.svg',
        title: 'Stap 3: Proefles',
        body: 'Leer elkaar kennen en maak een plan voor de komende bijlessen. Gratis en vrijblijvend.',
      },
      {
        icon: '/img/stappen/stap-4-bijles.svg',
        title: 'Stap 4: Bijles',
        body: 'Kies je pakket en houd je eigen docent, ook in het hoogseizoen.',
      },
    ],
  },

  /** The plain ladder: this campaign has no discount, so no `offer`. */
  priceLadder: {
    ...ladder,
    kicker: 'Tarieven · Utrecht',
  },

  trialCta: {
    formTitle: 'Vul je gegevens in en claim je plek',
    kicker: `Nog ${spotsLeft} plekken in Utrecht`,
    title: 'Claim je plek vóór het hoogseizoen.',
    body: `Van ${highSeason} zoekt iedereen bijles en raken onze docenten vol. Meld je nu aan, dan ben je zeker van een docent. De proefles is altijd 100% gratis.`,
    promises: [
      'Nu aanmelden: gegarandeerd een docent',
      'Snel een proefles ingepland',
      'Gratis en vrijblijvend kennismaken',
    ],
  },

  faqs: [
    {
      question: `Waarom zijn er maar ${spotsLeft} plekken?`,
      lead: 'Omdat elke leerling een eigen docent krijgt.',
      answer: `We nemen in Utrecht alleen leerlingen aan voor wie we een passende docent hebben. Op dit moment is er ruimte voor ${spotsLeft} nieuwe leerlingen.`,
    },
    {
      question: 'Wat gebeurt er als ik wacht tot het hoogseizoen?',
      lead: 'Dan kunnen we geen docent garanderen.',
      answer: `Van ${highSeason} is het de drukste periode van het jaar, met de toetsweken en de eindexamens. Onze docenten raken dan vol. Wie zich nu aanmeldt, heeft dan al een eigen docent.`,
    },
    {
      question: 'Moet ik meteen een pakket kiezen na de proefles?',
      lead: 'Nee.',
      answer: 'De proefles is 100% vrijblijvend. Wil je daarna doorgaan, dan kies je een pakket en houd je je docent.',
    },
    ...opening.faqs.slice(3),
  ],
} as const
