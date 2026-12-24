/**
 * Single source of truth for site-wide content.
 *
 * Copy lives here rather than inline in templates so the design session can
 * restructure layouts without rewriting text, and so contact details only ever
 * change in one place.
 */

import type { Run } from '~/data/kennisbank'
import { phone } from '~/data/phone'

export const tagline = 'Maakt het antwoord logisch.'

/**
 * The byline of a kennisbank article the company signs itself rather than one
 * docent. `useArticleJsonLd` points such an article at the organisation node.
 * It lives here and not in `kennisbank.ts`: `useJsonLd` runs on every page,
 * and importing it from there shipped every article body with every page.
 */
export const ORGANISATION_AUTHOR = 'Bijles Bèta'

export const contact = {
  /** The number lives in `phone.ts`; edit it there, not here. */
  phone: phone.display,
  phoneHref: phone.telHref,
  /** The same number: it is a WhatsApp Business line, which is why several
      pages link it at WhatsApp rather than at `tel:`, as bijlesbeta.nl does. */
  whatsappHref: phone.whatsappHref,
  email: 'contact@bijlesbeta.nl',
  emailHref: 'mailto:contact@bijlesbeta.nl',
  /** Sollicitaties go to a separate mailbox — shown beside the form on Docent worden. */
  applicationsEmail: 'info@bijlesbeta.nl',
  applicationsEmailHref: 'mailto:info@bijlesbeta.nl',
  /** The face beside the contact details on `/contact` and `/aanmelden`. */
  person: {
    name: 'Thijmen',
    role: 'Contactpersoon Bijles Bèta',
    photo: '/img/contactpersoon.webp',
    alt: 'Thijmen, de contactpersoon van Bijles Bèta',
  },
  address: {
    street: 'Noorderhaven 46',
    postalCode: '9712 VL',
    city: 'Groningen',
  },
  openingHours: 'Maandag t/m zaterdag, 10:00 – 18:00',
  /** Same information as `openingHours`, laid out as a two-column table. */
  openingHoursRows: [
    { days: 'Ma t/m Za', hours: '10:00 – 18:00' },
    { days: 'Zondag', hours: 'Gesloten' },
  ],
} as const

export const socials = [
  { label: 'Facebook', href: 'https://www.facebook.com/BijlesBeta' },
  { label: 'Instagram', href: 'https://www.instagram.com/bijlesbeta' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/bijlesbeta' },
  { label: 'X', href: 'https://x.com/bijles_beta' },
] as const

/**
 * Footer column of login links. Students and parents log in on `/mijn/`;
 * tutors still go to the Laravel portal, so theirs is a path on `portalUrl`.
 */
export const portalLinks: { label: string; to?: string; portalPath?: string }[] = [
  { label: 'Studenten', to: '/mijn/inloggen/' },
  { label: 'Ouders', to: '/mijn/inloggen/' },
  { label: 'Docenten', portalPath: '/login' },
]

export const legalLinks = [
  { label: 'Algemene voorwaarden', to: '/algemene-voorwaarden' },
  { label: 'Privacy statement', to: '/privacy' },
] as const

/**
 * Cookie banner copy. The banner opens on three buttons and a settings view
 * with a switch per category; `useCookieConsent` turns the switches into a
 * level. Each category's `key` matches a field of `ConsentCategories`.
 */
export const cookieConsent = {
  title: 'Cookie-instellingen',
  body:
    'We gebruiken cookies om deze site te laten werken, het gebruik te meten '
    + 'en je relevante advertenties te tonen. Lees ons',
  policyLabel: 'privacy statement',
  policyTo: '/privacy',
  /** Reopens the banner; sits in the footer's navigation column. */
  manageLabel: 'Beheer cookies',
  customise: 'Cookie-instellingen aanpassen',
  deny: 'Alle cookies weigeren',
  accept: 'Alle cookies accepteren',
  back: 'Terug',
  save: 'Voorkeuren opslaan',
  required: 'Vereist',
  on: 'Aan',
  off: 'Uit',
  necessary: {
    title: 'Noodzakelijk',
    body: 'Nodig voor beveiliging en de basisfuncties van de site.',
  },
  categories: [
    {
      key: 'statistieken',
      title: 'Statistieken',
      body: 'Meet hoe de site gebruikt wordt, zodat we hem kunnen verbeteren.',
    },
    {
      key: 'marketing',
      title: 'Marketing',
      body: 'Maakt advertenties persoonlijker en meet het resultaat ervan.',
    },
  ],
  /** Names the dialog for screen readers. */
  ariaLabel: 'Cookie-instellingen',
} as const

/**
 * Headline numbers, counted up when the band scrolls into view.
 * `value` is the number to count to; `suffix` is appended once it lands.
 */
export const stats: { value: number; suffix: string; label: string; note?: string }[] = [
  { value: 27, suffix: '', label: 'Docenten in ons team' },
  { value: 400, suffix: '+', label: 'Leerlingen geholpen' },
  { value: 45000, suffix: 'km', label: 'Naar bijles gefietst', note: 'Meer dan 1 keer de wereld rond!' },
]

export const statsIntro = {
  title: 'Bijles Bèta in cijfers',
  body: 'Wiskunde, natuurkunde en scheikunde: dát is waar wij goed in zijn. Al onze docenten volgen een bèta-opleiding aan een van de ',
  /** Set in bold at the end of `body`. */
  emphasis: 'grootste universiteiten van Nederland.',
} as const

export type Review = {
  rating: number
  title: string
  body: string
  author: string
  affiliation: string
}

export const reviews: Review[] = [
  {
    rating: 5,
    title: 'leuke bijles',
    body: 'leuke bijles je leert veel nu eindelijk voldoende gehaald, heel fijn dus.',
    author: 'Marco van der Wal',
    affiliation: 'Middelbarescholier',
  },
  {
    rating: 5,
    title: 'Roderick heeft mij supergoed geholpen',
    body: 'Mega tevreden bijles-student hier! Roderick heeft mij supergoed geholpen in mijn voorbereiding op mijn pre-masterstudie. Er werd met behulp van maatwerk meegedacht in waar mijn leerbehoefte lag wat ervoor heeft gezorgd dat ik zo veel meer zelfvertrouwen heb gekregen op het gebied van wiskunde en statistiek! Onwijs dankbaar voor. Top!',
    author: 'Janka Klein Entink',
    affiliation: 'Pre-master student',
  },
  {
    rating: 5,
    title: 'Haar cijfers zijn gestegen.',
    body: 'Onze dochter krijgt 1x per week bijles wiskunde van een docent van Bijles Beta. Wij zijn zeer tevreden. Hij legt goed uit, op een manier die onze dochter begrijpt. Haar cijfers zijn gestegen. Ook is de docent altijd op tijd en communiceert goed. Wij raden Bijles Beta zeker aan.',
    author: 'Roel Steunenberg',
    affiliation: 'Ouder van een middelbare scholier',
  },
  {
    rating: 5,
    title: 'Hij is deskundig en kan goed uitleggen.',
    body: 'Ik heb een paar keer bijles natuurkunde gehad van Sander. Hij is deskundig en kan goed uitleggen.\nVerder is het contact prettig en is hij flexibel in het inplannen van bijles afspraken. Ik ben erg tevreden dus.',
    author: 'Juul de Lange',
    affiliation: 'Middelbare scholier',
  },
  {
    rating: 5,
    title: 'Erg tevreden!',
    body: 'Sinds een tijdje volgt onze dochter nu bijles voor al haar Beta vakken, en ze heeft er duidelijk profijt van. Met hard werken en de juiste begeleiding helpen ze haar echt verder, waar de reguliere lessen ophouden. Erg tevreden!',
    author: 'Reinier Teekens',
    affiliation: 'Hanzehogeschool',
  },
]

/** The single review pulled out on the aanmelden page — the live page's own. */
export const featuredReview: Review =
  reviews.find((review) => review.author === 'Juul de Lange') ?? reviews[0]!

export const rating = { label: 'Uitstekend', stars: 5, count: '25+ Reviews' } as const

/** The three promises repeated under every hero. */
export const heroPromises = [
  'Altijd een persoonlijke match met de juiste docent',
  'Enthousiaste bèta-studenten van de grootste universiteiten van Nederland',
  'Sneller resultaat met effectieve 1-op-1 aandacht',
] as const

export const reassurance = '100% gratis, je zit nergens aan vast'

/**
 * `icon` names a path drawn inline in FeatureCard — the design uses custom
 * line drawings rather than an icon set.
 *
 * `short` is the one-line version `FeatureStrip` prints on the homepage, where
 * the four sit in a single card over the hero's bottom edge; `body` is what
 * `FeatureGrid` prints everywhere else.
 */
export const features = [
  {
    icon: 'board',
    title: 'De beste docenten',
    body: 'Onze docenten volgen een bèta-studie aan de universiteit en zijn zorgvuldig geselecteerd op kennis, motivatie en sociale vaardigheden.',
    short: 'Geselecteerde bèta-studenten',
  },
  {
    icon: 'team',
    title: 'Een hecht team',
    body: 'We hebben persoonlijk contact met onze leerlingen én tussen de docenten onderling. Zo zorgen we samen voor een prettige en effectieve bijleservaring.',
    short: 'Persoonlijk contact, korte lijntjes',
  },
  {
    icon: 'clock',
    title: 'Snel een docent',
    body: 'We schakelen snel, zodat jij direct kunt beginnen. Gemiddeld duurt het maar vijf dagen tussen je aanmelding en de proefles.',
    short: 'Gemiddeld vijf dagen tot je proefles',
  },
  {
    icon: 'coins',
    title: 'Een eerlijke prijs',
    body: 'Ons bedrijf wordt gerund door studenten: professioneel georganiseerd, korte lijntjes en altijd een eerlijke prijs.',
    short: 'Gerund door studenten',
  },
] as const

/**
 * One line and a photo per subject, for the vakken band on the homepage. The
 * line has to hold on a single row under a 210px photo, so keep it under
 * roughly 34 characters.
 */
export const subjectCards = [
  {
    slug: 'wiskunde-groningen',
    name: 'Wiskunde',
    image: '/img/wiskunde.webp',
    alt: 'Bijles wiskunde Groningen',
    body: 'Wiskunde is geen mysterie.',
  },
  {
    slug: 'natuurkunde-groningen',
    name: 'Natuurkunde',
    image: '/img/natuurkunde.webp',
    alt: 'Bijles natuurkunde Groningen',
    body: 'Achter elke formule zit een idee.',
  },
  {
    slug: 'scheikunde-groningen',
    name: 'Scheikunde',
    image: '/img/scheikunde.webp',
    alt: 'Bijles scheikunde Groningen',
    body: 'In scheikunde hangt alles samen.',
  },
] as const

export const story = {
  kicker: 'Al 9 jaar een begrip in de bèta Bijles',
  title: 'Ons verhaal',
  body: 'Bijles Bèta is ontstaan vanuit de afdeling wetenschap en techniek. Een kleine groep met ambitieuze studenten dacht dat het anders moest. Inmiddels staan onze docenten in meerdere studentensteden voor de klas. De bèta vakken verdienen het om met passie te worden overgedragen.',
} as const

export const teamIntro = {
  kicker: 'Een hecht team',
  title: 'Ontmoet je toekomstige docent',
  body: 'Wij zijn een team van universitaire bèta-studenten met passie voor onderwijs. Door samen te werken en ervaringen te delen, zorgen we voor de beste bijles voor elke leerling.',
} as const

/** The yellow trial-lesson block that closes most pages. */
export const trialCta = {
  title: 'Claim je eerste gratis proefles.',
  body: 'Zet de eerste stap in de investering voor jezelf, of je kind. De eerste proefles is altijd 100% gratis. Daarna kies je een pakket dat past.',
  promises: ['Bekwame bèta-docenten', 'Snel een proefles ingepland', 'Scherp geprijsd'],
} as const

export const faqIntro = {
  title: 'Moeilijke vragen bestaan niet!',
  before: 'Staat je vraag er niet tussen?',
  link: 'Neem contact op!',
} as const

/**
 * The contact page. Its FAQ sits beside the accordion rather than above it, so
 * it has its own lead-in instead of reusing `faqIntro`.
 */
export const contactPage = {
  kicker: 'Contact',
  title: 'Zo kan je ons bereiken',
  intro:
    'Hoi! Mijn naam is Thijmen en ik ben de contactpersoon van Bijles Bèta. Twijfel je ergens over of heb je een vraag? Neem dan nu contact op.',
  reachability:
    `Telefonisch of via WhatsApp bereikbaar op ${contact.phone}.`,
  faq: {
    title: 'Veelgestelde vragen (FAQ)',
    body: 'Bekijk onze veelgestelde vragen (FAQ)',
  },
  /** The panel beside the hero — placeholders stand in for labels here. */
  form: {
    kicker: 'Voor al je vragen',
    title: 'Contactformulier',
    firstName: 'Voornaam',
    lastName: 'Achternaam',
    email: 'E-mailadres',
    message: 'Bericht',
    /** The consent sentence; `privacyLink` is the linked word, then a full stop. */
    privacyPrefix: 'Ik ga akkoord met het',
    privacyLink: 'privacybeleid',
    /** Set in red directly after `privacy`, with no space between. */
    privacyRequired: '(Vereist)',
    submit: 'Verzenden',
    submitting: 'Versturen…',
  },
} as const

/**
 * Aanmelden. The live page runs without header or footer — the wizard is the
 * whole document — so this is the only copy on it that isn't a shared
 * component or part of the form itself (`data/signup.ts`).
 */
export const aanmeldenPage = {
  kicker: 'Aanmelden',
  /**
   * The page's only h1, so it describes the page rather than the contact rows
   * beneath it. It read 'Zo kan je ons bereiken' — copied from `contactPage`
   * — which left /aanmelden and /contact serving Google the same h1.
   */
  title: 'Meld je aan voor een gratis proefles',
  /** Beside the portrait, above the WhatsApp and e-mail rows. */
  help: {
    title: 'Hulp nodig bij het aanmelden?',
    body: `${contact.person.name} helpt je graag verder.`,
  },
  reviewsTitle: 'Wat mensen van ons vinden',
  faq: {
    title: 'Veelgestelde vragen (FAQ)',
    body: 'Bekijk onze veelgestelde vragen (FAQ)',
  },
} as const

/**
 * `/aanmelden/bedankt/`, where the wizard sends a visitor once the aanmelding
 * has reached us. It used to be a small block swapped in over the form, and
 * people didn't notice they were done.
 */
export const aanmeldenBedanktPage = {
  seoTitle: 'Bedankt voor je aanmelding',
  seoDescription:
    'Je aanmelding is binnen. We nemen binnenkort contact met je op om je gratis proefles in te plannen.',
  kicker: 'Aanmelding ontvangen',
  title: 'Bedankt voor je aanmelding!',
  body: 'We hebben je aanmelding goed ontvangen. We nemen binnenkort contact met je op om je gratis proefles in te plannen.',
  nextTitle: 'Zo gaat het verder',
  contactPrefix: 'Vragen in de tussentijd? App ons op',
  contactOr: 'of mail naar',
  home: 'Terug naar de homepage',
  loggedIn: 'Je bent meteen ingelogd, dus je kunt direct in je account kijken.',
  account: 'Naar mijn account',
} as const

/**
 * `/docent-worden/bedankt/`, where `ApplicationForm` sends an applicant once
 * the aanmelding has reached us. Which of `body`, `booked` and `notBooked`
 * shows depends on the kennismaking — see `useApplicationHandoff`.
 */
export const docentWordenBedanktPage = {
  seoTitle: 'Bedankt voor je aanmelding als docent',
  seoDescription:
    'Je aanmelding als docent is binnen. We nemen contact met je op voor een kennismakingsgesprek.',
  kicker: 'Aanmelding ontvangen',
  title: 'Bedankt voor je aanmelding!',
  body: 'Alles is correct ingevuld. Je hoort binnen een paar werkdagen van ons.',
  /** Followed by the time, e.g. "woensdag 16 december, 13:00 – 14:00". */
  booked: 'Alles is correct ingevuld. Je kennismaking staat gepland op',
  bookedLocation: 'Locatie:',
  notBooked: 'We hebben je gegevens ontvangen. Het moment dat je koos konden we helaas niet meer voor je vastleggen; we nemen contact op om een ander moment te kiezen.',
  contactPrefix: 'Vragen in de tussentijd? Mail ons op',
  home: 'Terug naar de homepage',
} as const

/** Shown by both variants of ContactForm once a message is through. */
export const contactFormSuccess = {
  title: 'Bedankt voor je bericht',
  body: 'We hebben je bericht ontvangen en nemen zo snel mogelijk contact met je op.',
} as const

/**
 * Zo werkt het — the route from aanmelding to the first bijles.
 *
 * `icon` names a path drawn inline in the page, as on `features`: the four
 * step illustrations from the design aren't in the repo, so these are line
 * icons in the brand amber. Swap them for the real drawings when they land.
 */
export const zoWerktHet = {
  title: 'Zo werkt het',
  intro:
    'Krijg snel de juiste match met een professionele bijles docent. Leer elkaar kennen tijdens de proefles, maak een plan voor de bijlessen en kies een pakket dat past.',
  /** The second hero button, pointing at `/over-ons`. */
  secondaryCta: 'Over ons',
  stepsIntro: {
    kicker: 'Zo werkt het',
    title: 'Van aanmelding tot betere cijfers!',
  },
  /**
   * `icon` is a path under `public/img/stappen` — bijlesbeta.nl's own
   * illustrations, lifted from its media library rather than redrawn. Two of
   * the four are vector; the Match and Bijles drawings are rasters inside an
   * SVG wrapper, which is how Elementor stored them.
   */
  steps: [
    {
      icon: '/img/stappen/stap-1-aanmelden.svg',
      title: 'Stap 1: Aanmelden',
      body: 'Meld je aan via ons handige aanmeldformulier.',
    },
    {
      icon: '/img/stappen/stap-2-match.svg',
      title: 'Stap 2: Match',
      body: 'We gaan direct op zoek naar een docent die goed bij jou past.',
    },
    {
      icon: '/img/stappen/stap-3-proefles.svg',
      title: 'Stap 3: Proefles',
      body: 'Leer elkaar kennen en maak een plan voor de komende bijlessen.',
    },
    {
      // Placeholder drawing until the real illustration lands.
      icon: '/img/stappen/stap-4-pakket.svg',
      title: 'Stap 4: Pakket kiezen',
      body: 'Na de proefles kies je een pakket met een vast aantal uren per vier lesweken. Wij en je docent adviseren je welk pakket het beste past. Hoe meer uren, hoe lager het uurtarief.',
      link: { label: 'Zo werken pakketten', to: '/pakketten' },
    },
    {
      icon: '/img/stappen/stap-4-bijles.svg',
      title: 'Stap 5: Bijles',
      body: 'Met jouw bijlesdocent krijg je stap voor stap grip op die lastige bètavakken.',
    },
  ] as { icon: string; title: string; body: string; link?: { label: string; to: string } }[],
  stepsLink: { label: 'Meld je hier aan', to: '/aanmelden' },
} as const

/** The Bijles Bèta / reguliere aanbieders comparison on Over ons and Zo werkt het. */
export const comparison = {
  kicker: 'Daarom kies je voor Bijles Bèta',
  title: 'De verschillen op een rij',
  us: {
    title: 'Bijles Bèta',
    body: 'Lokaal en persoonlijk.',
    points: [
      'Persoonlijk en betrokken in contact',
      'Klein team van bèta-studenten dat samenwerkt en elkaar goed kent',
      'Gespecialiseerd in de Bèta vakken',
      'Vaak dezelfde docent voor langere tijd',
      'Even appen of bellen is genoeg, we reageren snel en persoonlijk',
      'Snel een passende docent beschikbaar',
    ],
  },
  them: {
    title: 'Andere organisaties',
    body: 'Grote organisaties, lastig bereikbaar.',
    points: [
      'Anoniem en op afstand',
      'Grote poule van docenten die vaak wisselen of elkaar niet kennen',
      'Breed georiënteerd dus minder gefocust',
      'Docenten wisselen regelmatig door grote schaal',
      'Contact vaak via formulieren of klantenservice',
      'Langdurig inschrijfproces of wachttijd',
    ],
  },
} as const

/** One of the three alternating text/photo bands on `/het-bedrijf`. */
type StoryBlock = {
  /** Only the first band carries one — it is the hero button's target. */
  id?: string
  title: string
  /** Which side the photograph sits on; the live page runs right, left, right. */
  photo: 'left' | 'right'
  body: readonly (readonly Run[])[]
  cta?: { label: string; to: string }
  image: string
  imageAlt: string
}

type HetBedrijf = {
  hero: {
    title: string
    body: string
    cta: { label: string; href: string }
    image: string
    imageAlt: string
  }
  blocks: readonly StoryBlock[]
  innovaties: {
    kicker: string
    title: string
    intro: readonly (readonly Run[])[]
    items: readonly { title: string; body: readonly (readonly Run[])[] }[]
  }
}

/**
 * Het bedrijf — the company story page, measured back onto
 * bijlesbeta.nl/het-bedrijf/ (`post-1567.css`). Lives at `/het-bedrijf`,
 * separate from `/over-ons`, which keeps its own tutor roster and comparison
 * table.
 *
 * The copy is the live page's *verbatim*, which means it carries a handful of
 * its slips — "Het onstaan" in the hero button, "Binnen Bijles Bèta zijn
 * vanaf onze oprichting", "efficient", "ontwikkelen onze eigen kennisbank",
 * "leerlingen voor alle andere bezoekers", "tentamen week", "examen vragen"
 * and "centraal examens". They are transcribed, not introduced: fixing them
 * here would make the cutover a content change as well as a platform one.
 * Correct them on bijlesbeta.nl first, then here.
 *
 * Body copy is `Run[]` rather than plain strings because the live paragraphs
 * carry inline links and bold — see the `Run` note in `kennisbank.ts`.
 */
export const hetBedrijf: HetBedrijf = {
  hero: {
    title: 'Bèta Bijles in Groningen sinds 2017',
    body: 'Bijles Bèta is niet zomaar een bijles bedrijf. Wij zijn een groep van gepassioneerd bèta studenten in Groningen die onze passie voor het vak willen overbrengen aan anderen. Ontstaan met een duidelijke visie. Ontdek onze geschiedenis en onze kernwaarden.',
    /** The live label is missing a `t`; `#het-onstaan` is its href, so the
        first band carries that id rather than the spelling being corrected. */
    cta: { label: 'Het onstaan', href: '#het-onstaan' },
    image: '/img/bord.webp',
    imageAlt: 'Twee docenten van Bijles Bèta aan het schoolbord',
  },

  /**
   * The three alternating text/photo bands. `photo: 'left'` is the middle one
   * — the live page runs right, left, right.
   */
  blocks: [
    {
      id: 'het-onstaan',
      title: 'Ons verhaal',
      photo: 'right',
      body: [
        [
          'Bijles kan hét hulpmiddel zijn om een leerling weer mee te laten komen op school. In 2017 zagen Mathijn en Max, beiden met een passie voor de exacte vakken, dit als een unieke kans. Vanuit Groningen richtten zij Bijles Bèta op met een duidelijke visie: wij laten leerlingen zien hoe je bèta vakken aanpakt en wanneer je dat eenmaal ziet, wordt een bèta vak ontzettend leuk!',
        ],
      ],
      image: '/img/het-bedrijf-verhaal.webp',
      imageAlt: 'Twee docenten van Bijles Bèta met een kruiwagen',
    },
    {
      title: 'Onze aanpak',
      photo: 'left',
      body: [
        [
          'Voor ons is bijles een hulpmiddel om de leerling zo snel mogelijk weer mee te laten komen op school. We bieden handvatten waarmee leerlingen zelf de lessen beter kunnen volgen en de lol van het vak ontdekken. Onze prioriteit: een leerling leert zelf hoe je vraagstukken in een bèta vak aanpakt. Wij geven onze bijles vanuit passie voor de exacte vakken.',
        ],
        [
          'Wij geven bijles ',
          { text: 'wiskunde', link: '/bijles-wiskunde-groningen' },
          ', ',
          { text: 'natuurkunde', link: '/bijles-natuurkunde-groningen' },
          ' en ',
          { text: 'scheikunde', link: '/bijles-scheikunde-groningen' },
          ' vanuit een passie voor de exacte vakken op ',
          { text: 'vmbo', link: '/bijles-vmbo' },
          ', ',
          { text: 'havo', link: '/bijles-havo' },
          ' en ',
          { text: 'vwo', link: '/bijles-vwo' },
          ' niveau.',
        ],
      ],
      cta: { label: 'Meld je aan', to: '/aanmelden' },
      image: '/img/studenten.webp',
      imageAlt: 'Twee leerlingen werken samen aan wiskunde',
    },
    {
      title: 'Het team',
      photo: 'right',
      body: [
        [
          'Bijles Bèta wordt vanaf het begin volledig georganiseerd door studenten van de rijksuniversiteit Groningen. Hierdoor is een hecht team ontstaan die veel contact met elkaar hebben en van elkaar leren.',
        ],
        [
          'Dit wordt versterkt door ons unieke ',
          { text: 'buddy systeem', bold: true },
          '. Beginnende docenten worden gekoppeld aan ervaren docenten, tijdens ieder bijles traject is er geregeld contact tussen beide docenten. Hierdoor krijgt een beginnend docent de kennis en het zelfvertrouwen om een kwalitatieve bijles te verzorgen.',
        ],
      ],
      /** The live button points at `/over-ons`, not at its team anchor. */
      cta: { label: 'Ons team', to: '/over-ons' },
      image: '/img/teamuitje.webp',
      imageAlt: 'Het team van Bijles Bèta tijdens een teamavond',
    },
  ],

  innovaties: {
    kicker: 'Innovaties',
    title: 'Zo blijft onze Bijles efficient en effectief',
    intro: [
      [
        'Binnen Bijles Bèta zijn vanaf onze oprichting gefocust op innovatie. Wij proberen onze organisatie altijd zo efficient mogelijk te laten werken. Hierdoor kunnen we ',
        { text: 'onze tarieven', link: '/tarieven' },
        ' laag houden.',
      ],
      [
        'Daarnaast zijn we altijd bezig om onze dienst te verbeteren. Bijles lijkt misschien een simpel product, maar door innovaties proberen wij meer te bieden dan onze concurrenten.',
      ],
    ],
    items: [
      {
        title: 'Ons eigen administratie portaal',
        body: [
          [
            'Bijles Bèta heeft in de loop van de jaren een eigen administratie portaal ontwikkeld. In dit portaal geeft docenten, leerlingen en administratoren makkelijk toegang tot alle benodigde informatie. Lessen registratie, persoonsregistratie, facturatie en uitbetalingen gebeuren volledig automatisch.',
          ],
          [
            'Het systeem werkt zelfs zo goed dat het ondertussen ook door andere bijles bedrijven wordt gebruikt onder de naam ',
            { text: 'StaatGenoteerd', link: 'https://staatgenoteerd.nl' },
            '.',
          ],
        ],
      },
      {
        title: 'Bètatheek',
        body: [
          [
            'Bijles Bèta focust de goede uitleg van de stof. Sinds kort zijn we bezig met het ontwikkelen onze eigen kennisbank genaamd: ',
            { text: 'Bètatheek', bold: true },
            '. De bètatheek is een collectie van artikelen die elk een specifiek vraagstuk uitgebreid uitlegt. De bètatheek dient als oefenmateriaal voor onze eigen leerlingen voor alle andere bezoekers van onze website. Ook dient het als database voor onze docenten om oefenvragen uit te halen die ze kunnen gebruiken tijdens een bijles.',
          ],
          [
            'De bètatheek is nog in ontwikkeling en komt binnenkort beschikbaar! Blijf op de hoogte via een van onze sociale media kanalen.',
          ],
        ],
      },
      {
        title: 'Unieke examentraining',
        body: [
          [
            'Het centraal examen is misschien wel de belangrijkste toets tijdens de middelbare school. Bijles Bèta biedt hiervoor een unieke ondersteuning: ',
            { text: 'Bijles Bèta examentraining', bold: true },
            '.',
          ],
          [
            'Onze examentraining is een intensieve persoonlijke begeleiding in de periode tussen de laatste tentamen week en het centraal examen. Aan de hand van een speciaal ontwikkelde planning en toegang tot een uitgebreide collectie van uitwerkingen van examen vragen bereiden we onze leerlingen optimaal voor op de centraal examens.',
          ],
          [
            'Lees hier meer over onze ',
            { text: 'examentraining', link: '/examentraining' },
            '.',
          ],
        ],
      },
    ],
  },
}

/** The two alternating text/photo blocks on Over ons. */
export const overOnsBlocks = [
  {
    title: 'Persoonlijk contact',
    body: 'We kennen onze leerlingen, hun ouders én onze docenten persoonlijk. Dat maakt ons flexibel en zorgt dat we snel kunnen schakelen als dat nodig is. We denken actief mee en creëren een fijne sfeer, omdat je alleen goed leert als je je op je gemak voelt. Onze passie voor bèta-vakken proberen we in elke les over te brengen.',
    image: '/img/persoonlijk-contact.webp',
    alt: 'Twee docenten van Bijles Bèta aan het water in Groningen',
    cta: { label: 'Ons verhaal', to: '/#verhaal' },
  },
  {
    title: 'Vlot en efficiënt',
    body: 'We zijn klein, flexibel en reageren vlot. Geen ingewikkelde structuren of trage communicatie, maar bijles wanneer jij die nodig hebt. Contact gaat snel en makkelijk: via mail, telefoon of gewoon via WhatsApp. En omdat we efficiënt werken, blijven de kosten laag.',
    image: '/img/studenten.webp',
    alt: 'Leerlingen aan het werk',
    cta: { label: 'Meld je aan', to: '/aanmelden' },
  },
] as const

/** `/over-ons/bijles-beta` — "Bijles Bèta" under Over ons in the menu. */
export const overBijlesBetaPage = {
  seoTitle: 'Over Bijles Bèta',
  seoDescription:
    'Lokaal en persoonlijk: waarom leerlingen en ouders voor Bijles Bèta kiezen. De verschillen met andere organisaties op een rij.',
} as const

/** `/over-ons/onze-docenten` — "Onze docenten" under Over ons in the menu. */
export const onzeDocentenPage = {
  seoTitle: 'Onze docenten',
  seoDescription:
    'Maak kennis met de docenten van Bijles Bèta: universitaire bèta-studenten met passie voor onderwijs.',
  kicker: 'Over ons',
  title: 'Onze docenten',
  intro: teamIntro.body,
} as const

export const pricingIntro = {
  kicker: 'Tarieven en pakketten',
  title: 'Eerlijk geprijsd',
  body: 'Met pakketten motiveren we leerlingen om structureel bijles te nemen. Uit ervaring blijkt dat dit de beste manier is om de stof beter te begrijpen en tot een beter resultaat te komen. Een pakket loopt per periode van 4 lesweken.',
} as const

/**
 * The plain answer to "wat kost bijles", under the price ladder on /tarieven.
 * Search Console showed that page at position 45–70 for every cost question
 * (docs/SEO.md): it had the prices in cards and no sentence that states them.
 * The figures are read off `pricingPlans` and `looseLesson` where it renders.
 */
export const pricingAnswer = {
  title: 'Wat kost bijles bij Bijles Bèta?',
  body: (lowest: number, highest: number, loose: number) =>
    `Bijles wiskunde, natuurkunde of scheikunde kost bij ons €${lowest} tot €${highest} per uur met een pakket, en €${loose} per uur voor een losse les. De proefles is gratis. We rekenen geen inschrijf- of bemiddelingskosten; alleen buiten de stad kan er een reiskostenvergoeding van 5 euro per les bij komen.`,
  link: { label: 'Waar let je op bij de kosten van bijles?', to: '/kennisbank/wat-kost-bijles' },
} as const

/** The line under the homepage's subjects that says we are in Utrecht too. */
export const utrechtPointer = {
  text: 'Woon je in Utrecht? Daar geven we ook bijles aan huis.',
  link: { label: 'Bijles in Utrecht', to: '/bijles-aan-huis-utrecht' },
} as const

/** How the pricing packages work — the list beside the photo on Tarieven. */
export const pricingNotes = [
  'Een pakket loopt vier lesweken. Je kiest zelf je startweek.',
  'Vakantieweken tellen niet mee. In de zomervakantie pauzeert je pakket.',
  'Je kan altijd meer bijles afnemen dan in het pakket zit, je betaalt hetzelfde uurtarief.',
  'Niet gebruikte uren worden tegoed, zolang je pakket loopt.',
  'Opzeggen kan tot een week voor het einde van je periode.',
  'We rekenen geen inschrijf- of bemiddelingskosten.',
] as const

/** The pointer under the package cards, shared by every page with `PricingSection`. */
export const packageExplainer = {
  title: 'Hoe werkt een pakket?',
  body: 'Een periode duurt vier lesweken, vakanties tellen niet mee en ongebruikte uren worden tegoed.',
  link: { label: 'Alle regels op een rij', to: '/pakketten' },
  /** The button beside the "Zo werkt het" list on /tarieven. */
  cta: 'Zo werken pakketten',
} as const

export const pricingAssurances = [
  'Wis-, natuur- en scheikunde',
  'Kwalitatieve bijles',
  'Efficiënt en doelgericht',
] as const

/**
 * Docent worden — the page where new docenten sign up. The export keeps its
 * old name; the route was `/werken-bij` until docenten stopped being described
 * as employees.
 *
 * The hero used to open on the dark ink band; it now sits on the page's own
 * parchment like every other page.
 */
export const werkenBij = {
  hero: {
    title: 'Docent worden',
    intro:
      'Heb jij passie voor de bèta vakken en vind je het leuk om dit te delen met middelbare scholieren? Meld je dan aan als docent!',
    promises: [
      'Team van gepassioneerde bèta-docenten',
      'Ondersteuning van ervaren docenten',
      'Goede uitleg staat bij ons voorop',
    ],
    cta: 'Aanmelden als docent',
    image: '/img/werken-bij-hero.webp',
    imageAlt: 'Docent legt natuurkunde uit aan een leerling voor het schoolbord',
  },
  perksIntro: {
    kicker: 'Plezier, Passie en Vrijheid',
    title: 'Bijles geven via Bijles Bèta',
  },
  /*
    `icon` names a drawing in `public/img/feature-<icon>.svg`, the same set the
    homepage's FeatureGrid uses. Three are the live site's own; `clock` stands
    in for Flexibel, where bijlesbeta.nl draws a door — same illustration
    family, and the live artwork is a raster embedded in an Elementor SVG that
    isn't downloadable on its own.
  */
  perks: [
    {
      icon: 'team',
      title: 'Zelfstandig',
      body: 'Je geeft zelfstandig bijles. Wij ondersteunen wanneer het nodig is, maar zitten je niet in de weg.',
    },
    {
      icon: 'clock',
      title: 'Flexibel',
      body: 'Bepaal zelf wie je bijles wilt geven en regel zelf waar en wanneer je bijles wilt geven.',
    },
    {
      icon: 'board',
      title: 'Eigen manier',
      body: 'Geef bijles op je eigen manier, zolang het de leerling helpt.',
    },
    {
      icon: 'coins',
      title: 'Eerlijke vergoeding',
      body: 'Je ontvangt een eerlijke vergoeding voor elk uur bijles dat je geeft.',
    },
  ],
  perksLink: { label: 'Lees meer over onze docenten', to: '/over-ons/onze-docenten' },
  /** The way to the Utrecht page, in the column beside the form. */
  utrecht: { text: 'Studeer je in Utrecht? Lees meer over', label: 'bijles geven in Utrecht', to: '/bijles-geven-utrecht' },
  requirementsIntro: {
    /* bijlesbeta.nl writes "Benodigheden"; that's a typo and isn't copied. */
    kicker: 'Benodigdheden',
    title: 'Wie zoeken wij?',
    /** Set under the three cards. */
    note: 'Ervaring is niet nodig. Motivatie en vakkennis zijn genoeg!',
  },
  requirements: [
    {
      title: 'Science & Engineering',
      body: 'Bijles Bèta berust volledig op studenten die een bèta-studie volgen aan de universiteit. Dit doen wij om de kennis en de manier van denken te waarborgen.',
      image: '/img/werken-bij-science.webp',
      alt: 'Student van de faculteit Science & Engineering in het lab',
    },
    {
      title: 'Plezier en passie',
      body: 'Je ziet het als een uitdaging om middelbare scholieren te laten inzien dat bèta heel leuk kan zijn. Hiervoor moet je een passie hebben voor het vak en weten hoe je die overbrengt.',
      image: '/img/proefles.webp',
      alt: 'Twee leerlingen lachen tijdens het samen huiswerk maken',
    },
    {
      title: 'Betrokken en betrouwbaar',
      body: 'Onze leerlingen hebben vaak langere tijd dezelfde docent. Je komt je afspraken na, denkt mee met je leerling en laat het ons weten als er iets speelt.',
      image: '/img/bord.webp',
      alt: 'Docent schrijft natuurkundeformules op het schoolbord',
    },
  ],
  apply: {
    kicker: 'Aanmelden',
    title: 'Word bijlesdocent bij Bijles Bèta',
    body: 'Net begonnen met studeren of al een tijdje bezig? Op zoek naar een leuke bijbaan naast je studie? Word bijlesdocent bij Bijles Bèta! Wij geven wis-, natuur- en scheikundebijles aan middelbare scholieren en zoeken enthousiaste studenten die hun passie voor de bèta-vakken willen inzetten.',
    reasonsTitle: 'Waarom werken bij Bijles Bèta?',
    reasons: [
      'Ideaal te combineren met je studie',
      'Een eerlijke vergoeding voor elk uur dat je lesgeeft',
      'Je helpt leerlingen én houdt je eigen vakkennis scherp',
      'Je werkt dichtbij huis',
    ],
    /** The two visible steps of the form; the third is `/docent-worden/bedankt/`. */
    steps: ['Over jou', 'Motivatie en CV'],
    totalSteps: 3,
    stepLabel: (step: number, total: number) => `Stap ${step} van ${total}`,
    next: 'Volgende',
    back: 'Vorige',
    submit: 'Verzenden',
    heardFromLabel: 'Ik ken jullie via',
    /** The first option is the one the form starts on. */
    heardFromOptions: ['Praatje tijdens lecture', 'Via een docent of bekende', 'Social media', 'Google', 'Anders'],
    formKicker: 'Wij zoeken docenten',
    formTitle: 'Aanmelden als docent',
    /*
      The kennismaking question in the form. Only asked while the portal has
      times on offer — see `shared/utils/intake.ts` — so none of this names a
      date: the days and hours are the portal's.
    */
    intake: {
      label: 'Kennismaking',
      intro: 'Kies een moment om kennis met ons te maken. Een kennismaking duurt ongeveer een uur.',
      full: 'Bezet',
      none: 'Geen van deze momenten past',
      noneHint: 'Dan nemen we contact op om samen een ander moment te kiezen.',
      allFull: 'Alle momenten zijn op dit moment bezet. We nemen contact op om een ander moment te kiezen.',
    },
  },
  /** Checkbox options in the application form, in the order the live form lists them. */
  subjectOptions: [
    'Wiskunde A/C',
    'Wiskunde B/D',
    'Wiskunde',
    'Natuurkunde',
    'Scheikunde',
    'NaSk',
  ],
} as const

/**
 * The Examentraining page — a one-day exam bootcamp, distinct from the
 * ongoing weekly bijles. From the Claude Design handoff `Examentraining.dc.html`.
 */
export const examentraining = {
  hero: {
    /** Overrides RatingLine's default label; stars/count stay the sitewide ones. */
    ratingLabel: '9 jaar ervaring',
    title: 'Examentraining',
    intro:
      'Wij bieden een examentraining die jou op het juiste moment het duwtje geeft in de richting van een geslaagd eindexamen.',
    promises: [
      'Veel persoonlijke aandacht',
      'Door universitair geschoolde docenten',
      'Kleine klas van maximaal 8 leerlingen',
    ],
    cta: 'Meld je direct aan',
    image: '/img/examentraining-hero.webp',
    imageAlt: 'Docent voor het bord tijdens de examentraining',
  },
  /**
   * The four reasons the training works. Icons are left as placeholders —
   * no artwork was supplied for these in the design handoff.
   */
  features: {
    kicker: 'Examentraining van ervaren bijlesdocenten',
    title: 'Wat maakte onze examentraining effectief',
    items: [
      {
        title: 'Ervaren docenten',
        body: 'Onze docenten volgen een bèta-studie aan de universiteit en geven al jaren lang wekelijks bijles.',
      },
      {
        title: 'Kleine groepen',
        body: 'Bij onze examen training heb je kleine groepen (<10 leerling) en meerdere docenten voor maximale persoonlijk aandacht.',
      },
      {
        title: 'Goeie timing',
        body: 'Onze examentraining vindt plaats ongeveer 2 weken voor je examen. Precies het juiste moment.',
      },
      {
        title: 'Een scherpe prijs',
        body: 'De meest voordelige van Groningen met veel persoonlijke aandacht.',
      },
    ],
  },
  details: {
    kicker: 'Wat kost dat?!',
    title: 'Details',
    intro:
      'De Bijles Bèta examentraining duurt één dag. In de ochtend herhalen we de belangrijkste onderdelen. In de middag maken we samen een oefenexamen.',
    planningLabel: 'Planning:',
    planning: [
      { time: '9:00 – 12:00', label: 'Examenstof herhalen' },
      { time: '12:00 – 13:00', label: 'Pauze (neem je eigen brood mee)' },
      { time: '13:00 – 16:00', label: 'Samen het eindexamen 2024 maken' },
      { time: '16:00 – 17:00', label: 'Vragenuurtje' },
    ],
    datesLabel: 'Datums:',
    datesBody: 'Zie hieronder de datums per vak en niveau.',
    locationLabel: 'Locatie:',
    locationLines: ['Noorderhaven 46, 9712 VL Groningen', 'Ruime en rustige vergaderzaal van Rapide Software'],
    specialNoticeBefore: 'Let op, de volgende trainingen:',
    specialTrainings: ['vwo wiskunde A', 'vwo wiskunde B'],
    specialNoticeAfter: 'zijn op een andere locatie:',
    specialLocation: 'Henri Dunantlaan 2, 9728 HD Groningen',
  },
  /** The single "all-in-one" package card beside the details column. */
  pricing: {
    badge: 'Alles in één',
    title: 'Examentraining',
    blurb: 'ééndaagse examentraining waarbij we je volledig klaarstomen voor je examens.',
    price: 119,
    features: [
      'Veel persoonlijke aandacht',
      'Universitair geschoolde en ervaren docenten',
      'Kleine klas van maximaal 8 leerlingen',
    ],
    cta: 'Meld je aan',
  },
  video: {
    title: 'We stellen ons graag aan je voor!',
    body: [
      'Om je een idee te geven van onze examentraining hebben we een korte promotievideo opgenomen.',
      'Bekijk onze video!',
    ],
    cta: 'Meld je aan',
    caption: 'Klik hierboven om de video te starten',
    startLabel: 'Video starten',
  },
  levelsNotice: {
    kicker: 'Ga direct naar de juiste pagina',
    title: 'Welk niveau doe je?',
    noticeLead: 'Let op:',
    notice: 'de examentraining voor 2026 zijn afgerond.',
    body: 'Wil je nog ondersteuning voor je (her)examens. Vul dan onderstaand contact formulier in of meld je aan voor bijles.',
  },
  signup: {
    kicker: 'Meld je direct aan',
    title: 'Vul je gegevens in',
    noticeLead: 'Let op:',
    notice: 'Onze examentrainingen voor 2026 zijn inmiddels afgerond.',
    body: 'Wil je begeleiding voor je (her)examens. Vul dat het contactformulier hiernaast in of meld je aan voor onze bijles.',
  },
  /** This page's own FAQ set — separate from the sitewide `faqs`. */
  faqs: [
    {
      question: 'Wat doen we tijdens de examentraining?',
      answer:
        'In de ochtend leggen we de belangrijkste onderdelen van de examenstof nog een keer uit. Na de lunch maken we gezamenlijk het eindexamen van vorig jaar.',
    },
    {
      question: 'Wanneer is de examen training?',
      answer:
        'Onze examentraining vindt plaats ongeveer twee weken voor je examen. De datums per vak en niveau staan hierboven bij de details.',
    },
    {
      question: 'Kan ik ook bijles krijgen in combinatie met de examentraining?',
      answer:
        'Dat kan zeker. Veel leerlingen combineren de examentraining met wekelijkse bijles in de weken ervoor. Neem contact op en we kijken samen wat je nodig hebt.',
    },
  ],
} as const

/** A header item; `children` opens as a dropdown under it. */
export type NavItem = { label: string; to: string; children?: { label: string; to: string }[] }

export const nav: NavItem[] = [
  {
    label: 'Over ons',
    to: '/over-ons',
    children: [
      { label: 'Bijles Bèta', to: '/over-ons/bijles-beta' },
      { label: 'Onze docenten', to: '/over-ons/onze-docenten' },
    ],
  },
  { label: 'Tarieven', to: '/tarieven' },
  { label: 'Zo werkt het', to: '/zo-werkt-het' },
  { label: 'Docent worden', to: '/docent-worden' },
  { label: 'Contact', to: '/contact' },
]

export const subjects = [
  {
    slug: 'wiskunde-groningen',
    name: 'Wiskunde',
    description:
      'Van wiskunde A, B en C tot wiskunde D en statistiek. Onze docenten leggen de stof uit tot het klikt.',
  },
  {
    slug: 'natuurkunde-groningen',
    name: 'Natuurkunde',
    description:
      'Mechanica, elektriciteit, golven en meer — met veel oefenen aan de hand van echte examenopgaven.',
  },
  {
    slug: 'scheikunde-groningen',
    name: 'Scheikunde',
    description:
      'Rekenen aan reacties, organische chemie en evenwichten, uitgelegd door scheikundestudenten van de RUG.',
  },
] as const

export type PricingPlan = {
  slug: string
  name: string
  /** The pill above the plan name. */
  hoursLabel: string
  price: number
  regularPrice: number
  savingsLabel: string | null
  /** The price of one period, in small type under the card's button. */
  periodTotal: string
  blurb: string
  /** Highlighted with an amber border and a soft glow. */
  featured: boolean
  features: string[]
}

export const pricingPlans: PricingPlan[] = [
  {
    slug: 'uitgebreid',
    name: 'Uitgebreid',
    hoursLabel: 'Vanaf 12 uur per periode',
    price: 25,
    regularPrice: 36,
    savingsLabel: '€11 korting t.o.v. losse lessen',
    periodTotal: '€300 per periode van 4 lesweken (12 uur)',
    blurb: 'Krijg de bèta vakken weer volledig onder controle!',
    featured: false,
    features: [
      'Wis-, natuur- en scheikunde',
      'Geen servicekosten',
      'Gratis proefles',
      'Extra uren voor €25/uur',
    ],
  },
  {
    slug: 'standaard',
    name: 'Standaard',
    hoursLabel: 'Vanaf 8 uur per periode',
    price: 27,
    regularPrice: 36,
    savingsLabel: '€9 korting t.o.v. losse lessen',
    periodTotal: '€216 per periode van 4 lesweken (8 uur)',
    blurb: 'Structurele bijles voor beter begrip en een stevige basis in het vak.',
    featured: true,
    features: [
      'Wis-, natuur- en scheikunde',
      'Geen servicekosten',
      'Gratis proefles',
      'Extra uren voor €27/uur',
    ],
  },
  {
    slug: 'basis',
    name: 'Basis',
    hoursLabel: 'Vanaf 4 uur per periode',
    price: 30,
    regularPrice: 36,
    savingsLabel: '€6 korting t.o.v. losse lessen',
    periodTotal: '€120 per periode van 4 lesweken (4 uur)',
    blurb: 'Krijg een steuntje in de rug voor jouw volgende toets.',
    featured: false,
    features: [
      'Wis-, natuur- en scheikunde',
      'Geen servicekosten',
      'Gratis proefles',
      'Extra uren voor €30/uur',
    ],
  },
]

/**
 * Losse lessen — the flexible, no-package rate. Kept out of `pricingPlans`
 * deliberately: bijlesbeta.nl wants fewer students landing here instead of on
 * a package, so `PricingSection` renders it as a single quiet line below the
 * three cards rather than as a fourth card competing with them.
 */
export const looseLesson = {
  name: 'Losse lessen',
  blurb:
    'Flexibele bijles op maat, wanneer jij extra hulp nodig hebt. Je krijgt één keer per maand achteraf een factuur.',
  price: 36,
  cta: 'Gratis proefles',
} as const

export const faqs = [
  {
    question: 'Hebben jullie op de korte termijn docenten beschikbaar?',
    lead: 'Ja!',
    answer:
      'Wij hebben vrijwel altijd docenten beschikbaar die op de korte termijn bijles kunnen geven in de Bèta vakken bij jou aan huis. In drukke periodes laten we tijdig weten op welk termijn we docenten beschikbaar hebben.',
  },
  {
    question: 'Ik woon buiten de stad, kan ik ook bijles krijgen van jullie?',
    lead: 'Dat kan zeker!',
    answer:
      'Er valt vrijwel altijd iets te regelen. Leerlingen die buiten de stad wonen spreken vaak af met onze docenten op openbare locaties zoals de bibliotheek of de middelbare school. Mocht de afstand te doen zijn per fiets, dan rekenen wij vaak een reiskostenvergoeding van 5 euro per les, die rechtstreeks naar de docent gaat.',
  },
  {
    question: 'Wanneer en hoe betaal ik voor de bijles?',
    lead: 'Met een pakket krijg je de factuur aan het begin van je periode.',
    answer:
      'Je kunt al starten voordat je hebt betaald. Extra uren reken je kort na het einde van je periode af. Losse lessen factureren we achteraf, één keer per maand. Alle facturen zijn gemakkelijk online te betalen. Alle regels staan op de pagina Zo werken pakketten.',
  },
  {
    question: 'Ik zit niet op de middelbare school, kan ik ook bijles krijgen van jullie?',
    lead: 'Dat kan zeker!',
    answer:
      'Onze topdocenten zijn zeer flexibel, door hun brede kennis kunnen we ons makkelijk aanpassen aan jouw bijlesvraag. Al onze docenten zijn universitair bèta-student.',
  },
  {
    question: 'Ik moet de bijles helaas kort van te voren afzeggen, wat gebeurt er dan?',
    lead: 'Geef dat minstens 24 uur van te voren aan!',
    answer:
      'Bij ons geldt dat de bijles tot 24 uur van tevoren mag worden afgezegd. Hierna zijn wij genoodzaakt de bijles te verrekenen.',
  },
  {
    question: 'Geven jullie ook examen training?',
    lead: 'Dat doen we zeker!',
    answer:
      'We geven dit jaar examentraining voor het vak wiskunde. Voor alle andere vakken kunnen onze docenten je perfect voorbereiden op je examen via onze bijles.',
  },
]

/**
 * `/excel-training-groningen` — a 1-on-1 Excel training for professionals,
 * ported from the live page of the same URL. It is the one service on
 * bijlesbeta.nl that isn't bijles, and it sells to businesses rather than to
 * pupils, so it shares the chrome and nothing else.
 */
export const excelTraining = {
  hero: {
    ratingLabel: '9 jaar ervaring, 25 ervaren docenten',
    title: 'Excel Training Groningen voor professionals',
    intro:
      'Persoonlijke 1-op-1 begeleiding voor ondernemers en medewerkers die meer uit Excel willen halen. Geen abstracte voorbeelden maar direct toegepast op jouw persoonlijke situatie. Bij jou op locatie voor maar €60 per uur.',
    cta: 'Plan gratis intake',
  },
  intro: {
    title: 'Excel training op maat',
    body:
      'Geen standaard cursus met oefeningen die niets met jouw situatie te maken hebben. Bij Bijles Bèta werken we direct met jouw eigen spreadsheets en data. Zo leer je precies wat jij nodig hebt.',
    price: 'Persoonlijke training voor maar €60 per uur.',
  },
  pains: {
    title: 'Herkenbaar?!',
    items: [
      'Uren kwijt aan handmatig kopiëren en plakken tussen spreadsheets.',
      'Formules die niet doen wat je wilt (of die je niet begrijpt)',
      'Collega’s die "even snel" iets in Excel moeten doen, maar vastlopen',
      'Het gevoel dat Excel veel meer kan, maar je weet niet hoe',
    ],
    cta: 'Neem contact op',
  },
  curriculum: {
    kicker: 'Wat je leert',
    title: 'Wil jij ook een excel pro worden?',
    body:
      'Krijg persoonlijke training van onze ervaren bijlesdocenten. Hieronder zie je een overzicht van de onderwerpen die voorbij komen in onze training. Alles afgestemd op jouw behoefte.',
    groups: [
      {
        title: 'Basis & Gevorderd:',
        items: [
          'Efficiënt werken met grote datasets',
          'Formules: VERT.ZOEKEN, ALS, SOMMEN.ALS, INDEX/VERGELIJKEN',
          'Draaitabellen maken en analyseren',
          'Gegevens filteren, sorteren en opschonen',
          'Grafieken en visualisaties',
        ],
      },
      {
        title: 'Automatisering & Geavanceerd:',
        items: [
          'Sjablonen bouwen die je steeds kunt hergebruiken',
          'Data importeren uit andere bronnen',
          'Foutopsporing in formules',
          'Macro’s en automatisering (optioneel)',
          'Power Query basics (optioneel)',
        ],
      },
    ],
  },
  steps: [
    {
      title: 'Gratis intake gesprek',
      body: 'We bespreken je situatie, doelen en huidige Excel-niveau. 30 minuten, vrijblijvend.',
    },
    {
      title: 'Training op maat',
      body: 'Sessies van 1-2 uur, bij jou op locatie of online. We werken met jouw eigen bestanden.',
    },
    {
      title: 'Direct resultaat',
      body: 'Na elke sessie kun je het geleerde meteen toepassen in je werk.',
    },
  ],
  faq: {
    title: 'Moeilijke vragen bestaan niet!',
    items: [
      {
        question: 'Voor wie is deze training?',
        answer:
          'Ondernemers die zelf administratie doen, office managers die rapportages maken, accountants en boekhouders, en medewerkers die dagelijks met Excel werken.',
      },
      {
        question: 'Hoe lang duurt de training',
        answer:
          'Onze training bestaat uit 1-op-1 sessies. Het is precies zo lang als je nodig hebt. Je betaald ons per uur.',
      },
      {
        question: 'Ik ben een echte beginner. Is dat erg?',
        answer:
          'Helemaal niet. We beginnen waar jij staat. Of je nu de basis wilt leren of juist gevorderde functies, we passen de training aan op jouw niveau.',
      },
      {
        question: 'Kan ik ook een training voor meerdere medewerkers boeken?',
        answer:
          'Ja, neem contact op voor de mogelijkheden. We kunnen ook kleine groepen (2-3 personen) trainen.',
      },
      {
        question: 'In welk gebied zijn jullie actief?',
        answer:
          'We komen bij je op locatie in Groningen en omgeving. Online training is natuurlijk overal mogelijk.',
      },
    ],
  },
} as const

/**
 * `/u-pas` — for Utrecht households with a U-pas, whose tegoed can be spent on
 * bijles with us at Utrecht Science Park. Deliberately short: what it is,
 * three steps, and the proefles block.
 */
export const uPas = {
  seoTitle: 'Bijles met je U-pas',
  seoDescription:
    'Gebruik het tegoed van je U-pas voor bijles wiskunde, natuurkunde of scheikunde. 1-op-1 bijles op Utrecht Science Park, met een gratis proefles vooraf.',
  hero: {
    kicker: 'U-pas Utrecht',
    title: 'Bijles met het tegoed van je U-pas',
    intro:
      'Heb je een U-pas? Dan kun je je tegoed gebruiken voor bijles wiskunde, natuurkunde of scheikunde bij Bijles Bèta. De bijles is 1-op-1 en vindt plaats op Utrecht Science Park.',
    promises: [
      'Betaal je bijles met het tegoed van je U-pas',
      '1-op-1 bijles op Utrecht Science Park',
      'De proefles is altijd gratis',
    ],
    cta: 'Gratis proefles',
    imageAlt: 'Docent geeft 1-op-1 bijles aan een leerling',
  },
  steps: {
    kicker: 'Zo werkt het',
    title: 'In drie stappen aan de slag',
    items: [
      {
        title: 'Meld je aan',
        body: 'Vraag een gratis proefles aan en laat ons weten dat je een U-pas hebt.',
      },
      {
        title: 'Gratis proefles',
        body: 'Je maakt kennis met je docent op Utrecht Science Park. Dat kost je niets, ook geen tegoed.',
      },
      {
        title: 'Bijles met je tegoed',
        body: 'Bevalt het? Dan verrekenen we de bijlessen met het tegoed van je U-pas.',
      },
    ],
  },
} as const
