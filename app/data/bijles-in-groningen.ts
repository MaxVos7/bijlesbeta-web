import { actieGroningen } from './actie-groningen'
import { freeWeekBenefit, openingsactieUtrecht } from './openingsactie-utrecht'
import { faqs as siteFaqs, pricingPlans, stats } from './site'
import type { Vak } from '../composables/useVak'

/**
 * `/bijles-in-groningen` — a campaign page of its own for Groningen, built
 * around two promises: the first week free with every package, and the first
 * lesson paid back when it disappoints.
 *
 * **There is no proefles in this campaign.** The money-back promise takes its
 * place, so no line here may offer one, and neither may the steps after it:
 * the wizard and the thank-you page read this campaign's words from
 * `signupActieCopy`, under `campaignKey`.
 *
 * The offer is temporary, for exam preparation only, and `vol = vol`. No end
 * date and no count of places was ever given, so no line may name one.
 */
export const campaignKey = 'groningen-week'

const urgency = 'Tijdelijke actie, alleen ter voorbereiding op de examens. Vol = vol.'

const tutorCount = stats.find((s) => s.label === 'Docenten in ons team')?.value
const pupilCount = stats.find((s) => s.label === 'Leerlingen geholpen')?.value

/** The free week in hours per package: a quarter of its four lesweken. */
const freeWeekHours: Readonly<Record<string, number>> = openingsactieUtrecht.priceLadder.offer.hours

/** The free week per package, smallest first. */
const freeWeeks = pricingPlans
  .map((plan) => ({ slug: plan.slug, name: plan.name, hours: freeWeekHours[plan.slug] ?? 0, benefit: freeWeekBenefit[plan.slug] ?? 0 }))
  .sort((a, b) => a.hours - b.hours)

const example = freeWeeks.find((week) => week.slug === 'standaard') ?? freeWeeks[0]!

/** A sitewide question, taken over word for word so the two can't disagree. */
const siteFaq = (question: string) => siteFaqs.find((faq) => faq.question === question)!

/**
 * The package block of `/bijles-in-utrecht`, with the free week on every
 * package. Three things differ from it on purpose: the lines that offer a
 * proefles, the intro that counts losse lessen as a fourth package, and the "Goed om te weten" rules, which there still describe the
 * packages from before `/pakketten`.
 */
const ladder = actieGroningen.priceLadder
const priceLadder = {
  ...ladder,
  body: {
    long: 'Kies uit drie pakketten, of neem losse lessen. Elk pakket bevat precies hetzelfde: wis-, natuur- en scheikunde, geen servicekosten en de eerste week gratis. Het enige verschil is het aantal uur dat je per maand afneemt.',
    short: ladder.body.short,
  },
  included: {
    ...ladder.included,
    items: ladder.included.items.map((item) =>
      item.long === 'Gratis proefles' ? { long: 'Eerste week gratis', short: 'Eerste week gratis' } : item,
    ),
  },
  terms: {
    ...ladder.terms,
    items: [
      ladder.terms.items[0],
      { long: 'Opzeggen kan tot een week voor het einde van je periode.', short: 'Opzeggen tot een week voor het einde van je periode.' },
      { long: 'Niet gebruikte uren worden tegoed, zolang je pakket loopt.', short: 'Niet gebruikte uren worden tegoed.' },
      { long: 'Je krijgt de factuur aan het begin van je periode.', short: 'Factuur aan het begin van je periode.' },
    ],
  },
  offer: {
    title: 'Tijdelijk: eerste week gratis',
    saving: 'Je bespaart',
    firstMonth: 'Eerste maand',
    none: 'De gratis week geldt alleen bij een pakket.',
    hours: freeWeekHours,
  },
  cta: 'Claim je gratis week',
  note: 'Geld terug, als de eerste les tegenvalt',
}

const review = (author: string) => actieGroningen.reviews.find((item) => item.author === author)!

/** The page's copy; an ad's `?vak=` narrows it to that one subject. */
export function bijlesInGroningenFor(vak: Vak | null) {
  const subjects = vak ?? 'wiskunde, natuurkunde en scheikunde'
  const anySubject = vak ?? 'wiskunde, natuurkunde of scheikunde'

  return {
    seoTitle: `Bijles ${vak ? `${vak} ` : ''}in Groningen: eerste week gratis`,
    seoDescription: `Bijles in ${subjects} in Groningen, bij jou thuis of in de bieb. Tijdelijk is bij elk pakket de eerste week gratis. Niet tevreden met de eerste les? Dan krijg je die terugbetaald.`,

    cta: 'Claim je gratis week',
    /** The dark bar above the header. */
    urgency,
    stickyBar: 'Eerste week gratis. Vol = vol',

    /** Opens on the offer; the pain block follows under the form. */
    hero: {
      title: { before: `Bijles ${vak ? `${vak} ` : ''}in Groningen met de `, highlight: 'eerste week gratis' },
      body: `Een universitaire bèta-student komt bij je thuis en legt ${anySubject} uit tot je het snapt. Kies je een pakket, dan betaal je de eerste week niets.`,
      points: ['Niet tevreden met de eerste les? Geld terug', 'Geen inschrijf- of servicekosten', 'Elke maand aanpassen of opzeggen'],
      image: '/img/uitleg-b.webp',
      imageAlt: 'Een docent van Bijles Bèta legt een leerling iets uit aan tafel',
      ticket: {
        label: `${example.hours} uur per week`,
        value: `${example.hours} uur gratis`,
        note: `Dat scheelt €${example.benefit} op je factuur`,
      },
    },

    form: {
      title: 'Claim je gratis week',
      body: 'De actie is tijdelijk en vol = vol. Laat je gegevens achter, in de volgende stap kies je je vak en het aantal uur.',
    },

    pain: {
      kicker: 'Herken je dit?',
      title: `Je kind ziet steeds meer op tegen ${vak ?? 'wiskunde, natuurkunde of scheikunde'}`,
      items: [
        { title: 'De uitleg gaat te snel', body: 'In de klas is geen tijd om iets drie keer uit te leggen. Wie het dan nog niet snapt, moet toch mee naar het volgende hoofdstuk.' },
        { title: 'Het huiswerk blijft liggen', body: 'Beginnen is lastig als je niet weet hoe het moet. Dus wordt het uitgesteld, tot de avond voor de toets.' },
        { title: 'De cijfers zakken', body: 'Na een paar onvoldoendes gaat het zelfvertrouwen mee omlaag. Dan wordt het vak iets om tegenop te zien.' },
      ],
      turnTitle: 'We leggen het uit tot het klikt.',
      turnBody: 'Onze docenten nemen de tijd die er in de klas niet is. Als het kwartje valt, krijgt je kind weer zelfvertrouwen en gaat het volgende hoofdstuk ook beter.',
    },

    priceLadder,

    guarantee: {
      kicker: 'Onze garantie',
      title: { before: 'Niet tevreden met de eerste les? ', highlight: 'Dan krijg je die terugbetaald.' },
      body: 'Of het klikt met een docent, merk je pas als je samen aan tafel zit. Daarom ligt het risico van de eerste les bij ons.',
      steps: [
        { title: 'Je volgt je eerste les', body: 'Thuis of in de bieb, met een docent die we bij je hebben gezocht.' },
        { title: 'Valt de les tegen?', body: 'Stuur ons een appje of bel even en vertel wat er niet goed ging.' },
        { title: 'Je krijgt je geld terug', body: 'We betalen je de eerste les terug.' },
      ],
    },

    parents: {
      kicker: 'Wat ouders merken',
      title: 'Betere cijfers, en er niet meer tegenop zien',
      /** Whole sentences from the reviews on `/actie-groningen`, word for word. */
      lead: {
        quote: 'Onze zoon is van zware onvoldoendes naar voldoendes en zelfs een 7 op zijn eindexamen Wiskunde B gegaan.',
        author: review('Marianne').author,
        affiliation: review('Marianne').affiliation,
      },
      others: [
        {
          quote: 'Ze ziet er niet langer tegenop en heeft inmiddels een mooi voldoende gehaald.',
          author: review('Johanna').author,
          affiliation: review('Johanna').affiliation,
        },
        {
          quote: 'Sander legt goed uit, op een manier die onze dochter begrijpt. Haar cijfers zijn gestegen.',
          author: review('Roel').author,
          affiliation: review('Roel').affiliation,
        },
      ],
      image: '/img/studenten.webp',
      imageAlt: 'Twee jongens buigen zich samen over een wiskundeboek',
    },

    steps: {
      kicker: 'Zo begin je',
      title: 'In vier stappen aan de slag',
      items: [
        { icon: '/img/stappen/stap-1-aanmelden.svg', title: 'Meld je aan', body: 'Vul je gegevens in en kies je vak en het aantal uur per week.' },
        { icon: '/img/stappen/stap-2-match.svg', title: 'We zoeken je docent', body: `Iemand in Groningen die ${vak ? `goed is in ${vak} en ` : ''}past bij je niveau en je agenda.` },
        { icon: '/img/stappen/stap-4-pakket.svg', title: 'Je pakket start', body: 'Je krijgt de factuur met de gratis week eraf. Je kunt al beginnen voordat je hebt betaald.' },
        { icon: '/img/stappen/stap-4-bijles.svg', title: 'Je eerste les', body: 'Bij jou thuis of op een openbare plek, zoals de bieb. Valt de les tegen, dan krijg je die terugbetaald.' },
      ],
    },

    team: {
      kicker: 'Onze docenten',
      title: 'Van hen krijg je bijles, thuis of in de bieb',
      body: `Sinds 2017 geven we bijles in Groningen. Ons team telt ${tutorCount} docenten en hielp al meer dan ${pupilCount} leerlingen.`,
    },

    /** The package rules are `/pakketten`'s; the rest is the sitewide FAQ, read from there. Its
        question on docenten at short notice is left out: "Ja!" contradicts `vol = vol`. */
    faqs: [
      {
        question: 'Hoe lang loopt de actie?',
        lead: 'De actie is tijdelijk, en vol = vol.',
        answer: 'De gratis week is er alleen ter voorbereiding op de examens. Zitten onze docenten in Groningen vol, dan stopt de actie.',
      },
      {
        question: 'Hoe werkt de gratis week?',
        lead: 'De uren van je eerste week gaan van je factuur af.',
        answer: `${freeWeeks.map((week) => `Bij ${week.name} is dat ${week.hours} uur (€${week.benefit})`).join('. ')}. De gratis week geldt bij elk pakket, niet bij losse lessen.`,
      },
      {
        question: 'Wat als ik niet tevreden ben met de eerste les?',
        lead: 'Dan krijg je die les terugbetaald.',
        answer: 'Stuur ons een appje of bel even na de les, dan regelen we het.',
      },
      {
        question: 'Zit ik lang aan een pakket vast?',
        lead: 'Nee, een pakket loopt vier lesweken.',
        answer: 'Daarna begint vanzelf je volgende periode. Wil je stoppen, laat het ons dan uiterlijk een week voor het einde van je periode weten.',
      },
      {
        question: 'Waar krijg ik bijles?',
        lead: 'Bij jou thuis of op een openbare plek.',
        answer: 'Denk aan de bibliotheek of je middelbare school. Je spreekt met je docent af wat het beste uitkomt.',
      },
      siteFaq('Wanneer en hoe betaal ik voor de bijles?'),
      siteFaq('Ik woon buiten de stad, kan ik ook bijles krijgen van jullie?'),
      siteFaq('Ik moet de bijles helaas kort van te voren afzeggen, wat gebeurt er dan?'),
    ],

    closing: {
      title: 'Op tijd klaar voor de examens? Begin met een week gratis bijles',
      body: 'Tijdelijke actie, vol = vol. Niet tevreden met de eerste les? Dan krijg je die terugbetaald.',
      contact: 'Liever eerst even overleggen? Thijmen helpt je graag.',
      whatsapp: 'Stuur een appje',
    },
  }
}
