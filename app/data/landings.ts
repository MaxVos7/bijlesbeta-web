/**
 * Content for the subject/level/location landing pages served at
 * `/bijles-[slug]`.
 *
 * These are not a clean subject×city matrix — the real site has 11
 * independently-authored pages split across three different axes (subject,
 * school level, and "aan huis" modality/city), several of which have no city
 * segment at all (`bijles-vmbo`, `bijles-aan-huis`). So one flat list drives
 * one catch-all page, rather than a subject/city cross-product.
 *
 * Content pulled from the original WordPress export (ACF fields on each
 * page: inleiding, sub_titel, seo_tekst_titel, seo_tekst).
 */

import { faqs, looseLesson, pricingPlans } from '~/data/site'

export type LandingSegment = {
  text: string
  /** Present when this segment is an inline cross-link to another page. */
  to?: string
}

export type LandingParagraph = LandingSegment[]

export type LandingPage = {
  slug: string
  /** Used as both the <title>/H1 and the hero heading — kept as authored. */
  title: string
  /**
   * Overrides the <title> only, for the two landings whose live title differs
   * from their heading. Set, it replaces the whole title including the brand.
   */
  metaTitle?: string
  /** The kicker above the hero heading. */
  kicker: string
  /** The hero paragraph. */
  intro: string
  /** Heading for the SEO text-and-image block. */
  seoTitle: string
  /** The paragraphs of the SEO text-and-image block, with inline cross-links. */
  seoParagraphs: LandingParagraph[]
  /** Meta description. Empty string where the source page never had one. */
  seoDescription: string
  image: string
  imageAlt: string
  /**
   * What the subject covers per school year, printed as a list under the SEO
   * paragraphs. Every subject page carries one, in Groningen and in Utrecht,
   * and no sentence is shared between the two cities. The sources they were
   * checked against are in docs/SEO.md; re-read those before changing one.
   */
  levels?: { title: string; items: { label: string; body: string }[]; note?: string }
  /**
   * The page's own questions, in place of the sitewide `faqs`. `FaqSection`
   * emits the FAQPage markup from whatever it renders, so these stay in step.
   */
  faqs?: { question: string; lead?: string; answer: string }[]
}

/** The package rates, read off the plans so a price change can't leave a landing behind. */
const packageRates = pricingPlans.map((plan) => plan.price)
const lowestRate = Math.min(...packageRates)
const highestRate = Math.max(...packageRates)

/**
 * Under the Groningen lists. The exam programmes fix what is examined, not in
 * which year a school teaches it, so the lists may not read as a timetable.
 */
const orderNote =
  'De volgorde verschilt per school en per lesmethode. Je docent werkt met jouw boek en de planning van jouw school.'

/** The two sitewide questions that hold in every city, by their own wording. */
const sharedFaqs = faqs.filter(
  (item) => item.question.startsWith('Wanneer en hoe betaal ik') || item.question.includes('afzeggen'),
)

/**
 * The questions on the Utrecht pages. The sitewide set speaks of Groningen
 * (the examentraining, meeting at the library outside the city), so Utrecht
 * gets its own: where the lesson is, what it costs, the U-pas and who teaches.
 * Every answer restates something the site already says elsewhere — the
 * campaign pages, `/u-pas` and `/tarieven` — and nothing new.
 */
function utrechtFaqs(subject?: string): NonNullable<LandingPage['faqs']> {
  // "bijles wiskunde B in Utrecht" on a subject page, "bijles in Utrecht" on the city's own.
  const bijles = subject ? `bijles ${subject}` : 'bijles'

  return [
    {
      question: `Waar is de ${bijles} in Utrecht?`,
      lead: 'Bij jou thuis of op een openbare plek.',
      answer:
        'Onze docenten komen bij je thuis in Utrecht, op een vast moment in de week. Je kunt ook afspreken op een openbare plek, zoals de bibliotheek. Betaal je met een U-pas, dan is de bijles op Utrecht Science Park.',
    },
    {
      question: `Wat kost ${bijles} in Utrecht?`,
      lead: `Met een pakket €${lowestRate} tot €${highestRate} per uur.`,
      answer: `Hoe meer uren per periode van vier lesweken, hoe lager het uurtarief. Een losse les kost €${looseLesson.price} per uur. De proefles is gratis en we rekenen geen inschrijf- of bemiddelingskosten.`,
    },
    {
      question: 'Kan ik de bijles betalen met mijn U-pas?',
      lead: 'Ja.',
      answer:
        'Je kunt het tegoed van je U-pas gebruiken voor bijles wiskunde, natuurkunde of scheikunde. Laat bij je aanmelding weten dat je een U-pas hebt. Op de pagina Bijles met je U-pas staat hoe het werkt.',
    },
    {
      question: 'Wie geeft de bijles?',
      lead: 'Universitaire bèta-studenten.',
      answer:
        'Al onze docenten zijn universitair bèta-student. Ze hebben de stof zelf kort geleden gehad en gebruiken haar dagelijks in hun studie. In de gratis proefles maak je kennis met je docent en maken jullie samen een plan.',
    },
    ...sharedFaqs,
  ]
}

export const landings: LandingPage[] = [
  {
    slug: 'wiskunde-groningen',
    title: 'Bijles Wiskunde in Groningen',
    kicker: 'Wiskunde bijles aan huis',
    intro:
      'Van brugklas tot eindexamen: onze RUG-studenten helpen je wiskunde écht begrijpen. Persoonlijk, aan huis of op een openbare plek, en zonder lange contracten.',
    seoTitle: 'Het kwartje moet vallen',
    seoDescription:
      'Zoek je bijles wiskunde in Groningen? Onze RUG-studenten komen bij je thuis. Van wiskunde A tot B, alle niveaus. ✓ Gratis proefles',
    image: '/img/uitleg-b.webp',
    imageAlt: 'Bijles wiskunde in Groningen',
    seoParagraphs: [
      [{ text: 'Zoek je bijles wiskunde in Groningen? Bij Bijles Bèta krijg je persoonlijke begeleiding van studenten die zelf wiskunde of een bèta-studie volgen aan de Rijksuniversiteit Groningen. Ze snappen de stof én weten hoe ze het moeten uitleggen.' }],
      [{ text: 'Onze wiskunde bijles is voor alle niveaus: ' }, { text: 'vmbo', to: '/bijles-vmbo' }, { text: ', ' }, { text: 'havo', to: '/bijles-havo' }, { text: ' en ' }, { text: 'vwo', to: '/bijles-vwo' }, { text: '. Van de brugklas tot je eindexamen. Volg je ' }, { text: 'wiskunde A', to: '/bijles-wiskunde-a-groningen' }, { text: ' of ' }, { text: 'wiskunde B', to: '/bijles-wiskunde-b-groningen' }, { text: '? Onze docenten hebben ervaring met beide varianten.' }],
      [{ text: 'Wat bijles wiskunde in Groningen bij ons bijzonder maakt? We komen ' }, { text: 'bij je thuis', to: '/bijles-aan-huis' }, { text: '. Geen reistijd, geen gedoe. Gewoon effectief werken aan jouw wiskunde in je eigen omgeving. Leer je liever ergens anders? Dan spreek je met je docent af op een openbare plek, zoals de bibliotheek.' }],
      [{ text: 'Wil je vast zelf aan de slag? In onze kennisbank leggen onze docenten uit waar het bij ' }, { text: 'lineaire verbanden', to: '/kennisbank/lineaire-verbanden' }, { text: ' vaak misgaat, hoe ' }, { text: 'rekenen met procenten', to: '/kennisbank/rekenen-met-procenten' }, { text: ' werkt en hoe je ' }, { text: 'effectief leert voor een wiskundetoets', to: '/kennisbank/effectief-leren-voor-je-wiskundetoets' }, { text: '.' }],
      [{ text: 'Bekijk onze ' }, { text: 'tarieven', to: '/tarieven' }, { text: ' of lees ' }, { text: 'hoe het werkt', to: '/zo-werkt-het' }, { text: '. We starten altijd met een gratis proefles – vrijblijvend en zonder opzegtermijn.' }],
    ],
    levels: {
      title: 'Wiskunde van klas 1 tot en met vwo 6',
      items: [
        { label: 'Klas 1 en 2', body: 'Rekenen met negatieve getallen, breuken en procenten, formules met letters, grafieken tekenen, en oppervlakte en inhoud.' },
        { label: 'Klas 3', body: 'Kwadratische formules en vergelijkingen, haakjes wegwerken en ontbinden, en zijden en hoeken berekenen in een driehoek. In dit jaar kies je ook welke wiskunde je in de bovenbouw volgt.' },
        { label: 'Havo 4', body: 'Vanaf hier splitst het vak. Bij wiskunde A werk je met tabellen, lineaire formules en data, bij wiskunde B met machten, logaritmen en de afgeleide.' },
        { label: 'Havo 5', body: 'Bij A exponentiële groei en conclusies trekken uit een steekproef. Bij B goniometrie, cirkels en meetkundige berekeningen. In mei volgt het centraal examen.' },
        { label: 'Vwo 4', body: 'Bij A formules en grafieken, telproblemen en de eerste statistiek. Bij B vergelijkingen van een hogere graad, logaritmen en differentiëren.' },
        { label: 'Vwo 5', body: 'Bij A kansverdelingen en hypothesen toetsen. Bij B sinusoïden, vectoren en de eerste integralen.' },
        { label: 'Vwo 6', body: 'Bij A rijen en optimaliseren met de afgeleide. Bij B limieten, asymptoten en meetkunde met coördinaten, en daarna oefenen met oude examens.' },
      ],
      note: orderNote,
    },
  },
  {
    slug: 'wiskunde-a-groningen',
    title: 'Bijles Wiskunde A in Groningen',
    kicker: 'Statistiek begrijpelijk gemaakt',
    intro:
      'Statistiek, kansrekening en data-analyse: wiskunde A vraagt een andere aanpak. Onze docenten leren je niet alleen de theorie, maar ook hoe je je grafische rekenmachine optimaal gebruikt.',
    seoTitle: 'Data en kansen onder controle',
    seoDescription:
      'Bijles wiskunde A in Groningen. Statistiek, kansrekening en je grafische rekenmachine - onze docenten maken het helder. ✓ Gratis proefles ✓ Aan huis',
    image: '/img/uitleg-b.webp',
    imageAlt: 'Docent legt wiskunde A uit tijdens de bijles',
    seoParagraphs: [
      [{ text: 'Wiskunde A draait om statistiek, kansrekening en data-analyse. Normale verdelingen, hypothesetoetsen, exponentiële groei - het kan behoorlijk abstract zijn. Bij Bijles Bèta krijg je bijles wiskunde A van studenten die de stof helder kunnen uitleggen.' }],
      [{ text: 'Onze docenten maken statistiek concreet met praktische voorbeelden. We oefenen veel met examenopgaven, zodat je niet alleen de theorie kent maar ook weet hoe je die onder tijdsdruk toepast.' }],
      [{ text: 'Bij wiskunde A is je grafische rekenmachine onmisbaar. Onze docenten leren je alle handige functies: van normale verdelingen berekenen tot regressieanalyses uitvoeren.' }],
      [{ text: 'Lees je liever eerst zelf iets na? In onze kennisbank staan voorbeelden met uitwerking van ' }, { text: 'de kruistabel', to: '/kennisbank/kruistabel' }, { text: ', ' }, { text: 'de effectgrootte', to: '/kennisbank/effectgrootte' }, { text: ' en ' }, { text: 'exponentiële verbanden', to: '/kennisbank/exponentiele-verbanden' }, { text: '. Moet je nog kiezen? Dan helpt ' }, { text: 'wiskunde A of B kiezen', to: '/kennisbank/wiskunde-a-of-b' }, { text: '.' }],
      [{ text: 'We geven bijles wiskunde A aan ' }, { text: 'havo', to: '/bijles-havo' }, { text: ' en ' }, { text: 'vwo', to: '/bijles-vwo' }, { text: ' leerlingen. Bekijk ' }, { text: 'hoe het werkt', to: '/zo-werkt-het' }, { text: ' en onze ' }, { text: 'tarieven', to: '/tarieven' }, { text: '. De bijles is ' }, { text: 'aan huis', to: '/bijles-aan-huis' }, { text: ' in Groningen, of op een openbare plek zoals de bibliotheek. We starten met een gratis proefles.' }],
    ],
    levels: {
      title: 'Wiskunde A per leerjaar, op havo en vwo',
      items: [
        { label: 'Havo 4', body: 'Tabellen en grafieken lezen, lineaire verbanden, handig tellen, veranderingen beschrijven met een toenamediagram, en data samenvatten in een gemiddelde, mediaan en spreiding.' },
        { label: 'Havo 5', body: 'Exponentiële groei, twee groepen vergelijken en een uitspraak doen op basis van een steekproef. Telproblemen en veranderingen toetst je school zelf; het centraal examen gaat over verbanden en statistiek.' },
        { label: 'Vwo 4', body: 'Lineaire formules en machtsverbanden, telproblemen met permutaties en combinaties, en het begin van statistiek en kansrekening.' },
        { label: 'Vwo 5', body: 'De binomiale en de normale verdeling, hypothesen toetsen, statistiek met de computer, logaritmen en de regels voor differentiëren.' },
        { label: 'Vwo 6', body: 'Rekenkundige en meetkundige rijen, sinusoïden, en maxima en minima vinden met de afgeleide. Statistiek en kansrekening horen op het vwo bij het schoolexamen, niet bij het centraal examen.' },
      ],
      note: orderNote,
    },
  },
  {
    slug: 'wiskunde-b-groningen',
    title: 'Bijles Wiskunde B in Groningen',
    kicker: 'Van abstract naar begrijpelijk',
    intro:
      'Differentiëren, integreren, complexe functies - wiskunde B is pittig. Onze bèta-studenten maken het begrijpelijk en bereiden je voor op je examen én je vervolgstudie.',
    seoTitle: 'Wiskunde B onder de knie',
    seoDescription:
      'Bijles wiskunde B in Groningen van RUG-studenten. Differentiëren, integreren, goniometrie - wij maken het begrijpelijk. ✓ Gratis proefles ✓ Aan huis',
    image: '/img/bord.webp',
    imageAlt: 'Docent werkt een wiskunde B-opgave uit op het bord',
    seoParagraphs: [
      [{ text: 'Wiskunde B is het technische profiel. Differentiëren, integreren, limieten, complexe functies - het is abstract en veeleisend. Bij Bijles Bèta krijg je bijles wiskunde B van studenten die deze stof dagelijks gebruiken in hun eigen studie aan de RUG.' }],
      [{ text: 'Onze docenten beginnen bij het concept. Wat ís een afgeleide eigenlijk? Waarom werkt integreren zo? Als je dat snapt, worden de rekenregels vanzelf logisch. Geen trucjes, maar echt begrip.' }],
      [{ text: 'Naast analyse helpen we je ook met goniometrie, vectoren en analytische meetkunde. Of je nu op de ' }, { text: 'havo', to: '/bijles-havo' }, { text: ' of het ' }, { text: 'vwo', to: '/bijles-vwo' }, { text: ' zit - onze aanpak past zich aan jouw niveau aan.' }],
      [{ text: 'Zit je nu vast bij een som over differentiëren? Begin dan in onze kennisbank bij ' }, { text: 'wat een afgeleide is', to: '/kennisbank/afgeleide-functies' }, { text: ', ga door met ' }, { text: 'de technieken voor differentiëren', to: '/kennisbank/technieken-voor-differentieren' }, { text: ' en oefen daarna met ' }, { text: 'substitutie', to: '/kennisbank/substitutie' }, { text: '. Kom je er niet uit, neem de vraag dan mee naar de bijles.' }],
      [{ text: 'Ga je een technische studie doen? Dan is een goede basis in wiskunde B essentieel. Bekijk onze ' }, { text: 'tarieven', to: '/tarieven' }, { text: ' en start met een gratis proefles. We komen ' }, { text: 'bij je thuis', to: '/bijles-aan-huis' }, { text: ' in Groningen, maar afspreken op een openbare plek zoals de bibliotheek kan ook.' }],
    ],
    levels: {
      title: 'Wiskunde B per leerjaar, op havo en vwo',
      items: [
        { label: 'Havo 4', body: 'Formules herleiden, hoeken en afstanden berekenen, rekenen met machten, exponenten en logaritmen, en kennismaken met de afgeleide.' },
        { label: 'Havo 5', body: 'Sinus en cosinus als functie, lijnen en cirkels met coördinaten, exponentiële en logaritmische functies, en opgaven waarin meetkunde en algebra samenkomen.' },
        { label: 'Vwo 4', body: 'Tweedegraadsfuncties en modulusfuncties, stelsels en vergelijkingen van een hogere graad, logaritmen, en differentiëren met onder meer de kettingregel.' },
        { label: 'Vwo 5', body: 'De eenheidscirkel en sinusoïden, het getal e en de natuurlijke logaritme, vectoren, en oppervlakte en inhoud berekenen met een integraal.' },
        { label: 'Vwo 6', body: 'Limieten, perforaties en asymptoten, buigpunten, en meetkundeproblemen waarbij je zelf de aanpak kiest. Het centraal examen vraagt functies, integralen, goniometrie en meetkunde.' },
      ],
      note: orderNote,
    },
  },
  {
    slug: 'natuurkunde-groningen',
    title: 'Bijles Natuurkunde in Groningen',
    kicker: 'Natuurkunde logisch gemaakt',
    intro:
      'Van mechanica tot elektriciteit: natuurkunde wordt logisch als je het concept snapt. Onze docenten leggen eerst uit waarom iets werkt - daarna worden de formules vanzelf helder.',
    seoTitle: 'Eerst snappen, dan rekenen',
    seoDescription:
      'Bijles natuurkunde in Groningen door RUG-studenten. Van mechanica tot elektriciteit - wij maken het logisch. ✓ Gratis proefles ✓ Aan huis ✓ Alle niveaus',
    image: '/img/natuurkunde.webp',
    imageAlt: 'Bijles natuurkunde in Groningen',
    seoParagraphs: [
      [{ text: 'Zoek je bijles natuurkunde in Groningen? Natuurkunde is overal om je heen, maar het vak kan behoorlijk abstract zijn. Formules, eenheden, berekeningen - bij Bijles Bèta maken we het weer logisch.' }],
      [{ text: 'Onze docenten zijn natuurkunde- en techniekstudenten aan de Rijksuniversiteit Groningen. Ze leggen eerst het concept uit: waarom werkt iets zo? Wat gebeurt er eigenlijk? Pas als je dat snapt, gaan we rekenen. Dan worden die formules opeens logisch.' }],
      [{ text: 'Of je nu vastloopt bij mechanica, elektriciteit, golven of kernfysica - wij helpen je verder. We werken met jouw lesboek en methode, of je nu op het ' }, { text: 'vmbo', to: '/bijles-vmbo' }, { text: ', de ' }, { text: 'havo', to: '/bijles-havo' }, { text: ' of het ' }, { text: 'vwo', to: '/bijles-vwo' }, { text: ' zit.' }],
      [{ text: 'Formules die niet blijven hangen? Lees in onze kennisbank hoe je ' }, { text: 'formules onthoudt zonder te stampen', to: '/kennisbank/formules-onthouden-bij-natuurkunde' }, { text: '. Je vindt er ook uitleg over ' }, { text: 'de wetten van Newton', to: '/kennisbank/wetten-van-newton' }, { text: ', ' }, { text: 'het elektromagnetisch spectrum', to: '/kennisbank/elektromagnetisch-spectrum' }, { text: ' en ' }, { text: 'een oefenvraag over halveringstijd', to: '/kennisbank/halveringstijd-tsjernobyl' }, { text: '.' }],
      [{ text: 'Onze bijles natuurkunde is ' }, { text: 'aan huis', to: '/bijles-aan-huis' }, { text: ' in Groningen en omgeving. Heb je thuis geen rustige plek, dan kan het ook op een openbare plek, zoals de bibliotheek. Bekijk onze ' }, { text: 'tarieven', to: '/tarieven' }, { text: ' en start met een gratis proefles.' }],
    ],
    levels: {
      title: 'Natuurkunde van klas 3 tot en met vwo 6',
      items: [
        { label: 'Klas 3', body: 'Snelheid en versnelling, krachten langs één lijn, schakelingen in serie en parallel, dichtheid en de breking van licht. Omrekenen van eenheden komt overal terug.' },
        { label: 'Havo 4', body: 'Bewegingen in grafieken, krachten ontbinden, en arbeid en energie. Op sommige scholen komen elektriciteit en materialen dit jaar ook al aan bod.' },
        { label: 'Havo 5', body: 'Trillingen en golven, ioniserende straling en medische beeldvorming, en banen in het zonnestelsel. Daarna komt de stof van beide jaren samen in het centraal examen.' },
        { label: 'Vwo 4', body: 'Versnellen, vertragen en vallen, schuine krachten, vermogen en weerstand in een schakeling, en het deeltjesmodel van materialen.' },
        { label: 'Vwo 5', body: 'Staande en lopende golven, de lorentzkracht en inductie, behoud van energie, en cirkelbanen met de gravitatiekracht.' },
        { label: 'Vwo 6', body: 'Deeltjes versnellen in een elektrisch veld, de straling van sterren en de quantumwereld. Bij het vwo horen ook twee keuzeonderwerpen, zoals relativiteit of kern- en deeltjesprocessen.' },
      ],
      note: orderNote,
    },
  },
  {
    slug: 'scheikunde-groningen',
    title: 'Scheikunde Bijles Groningen',
    kicker: 'Van formules naar begrip',
    intro:
      'Mol rekenen, reactievergelijkingen, organische chemie - scheikunde vraagt om een systematische aanpak. Onze docenten bouwen stap voor stap aan jouw begrip.',
    seoTitle: 'Scheikunde stap voor stap',
    seoDescription:
      'Bijles scheikunde in Groningen door RUG-studenten. Mol rekenen, BINAS, organische chemie - wij helpen je verder. ✓ Gratis proefles ✓ Aan huis',
    image: '/img/lab.webp',
    imageAlt: 'Bijles scheikunde in Groningen',
    seoParagraphs: [
      [{ text: 'Zoek je bijles scheikunde in Groningen? Scheikunde is het vak van moleculen, reacties en berekeningen. Mol rekenen, reactievergelijkingen balanceren, organische structuren - er komt veel bij kijken. Bij Bijles Bèta krijg je begeleiding van studenten die het vak zelf studeren aan de RUG.' }],
      [{ text: 'Het beruchte mol rekenen is voor veel leerlingen een struikelblok. Onze docenten hebben een duidelijke aanpak: we beginnen bij de basis en bouwen stap voor stap op. Met veel oefening en herhaling, want scheikunde leer je door te doen.' }],
      [{ text: 'De BINAS is je beste vriend bij scheikunde - als je weet hoe je hem moet gebruiken. Onze docenten leren je niet alleen de stof, maar ook hoe je efficiënt met je tabellenboek werkt. Of het nu gaat om zuur-base reacties, redox of organische chemie.' }],
      [{ text: 'Wil je tussendoor oefenen? In onze kennisbank staan ' }, { text: 'de vaste stappen voor rekenen aan reacties', to: '/kennisbank/rekenen-aan-reacties-scheikunde' }, { text: ', vragen met uitwerking over ' }, { text: 'het periodiek systeem', to: '/kennisbank/periodiek-systeem' }, { text: ' en uitleg over ' }, { text: 'zouten en oplosreacties', to: '/kennisbank/zouten' }, { text: '.' }],
      [{ text: 'We geven bijles scheikunde aan ' }, { text: 'vmbo', to: '/bijles-vmbo' }, { text: ', ' }, { text: 'havo', to: '/bijles-havo' }, { text: ' en ' }, { text: 'vwo', to: '/bijles-vwo' }, { text: ' leerlingen. De bijles is ' }, { text: 'aan huis', to: '/bijles-aan-huis' }, { text: ' in Groningen of, als je dat fijner vindt, op een openbare plek zoals de bibliotheek. Bekijk onze ' }, { text: 'tarieven', to: '/tarieven' }, { text: ' en start met een gratis proefles.' }],
    ],
    levels: {
      title: 'Scheikunde van klas 3 tot en met vwo 6',
      items: [
        { label: 'Klas 3', body: 'Zuivere stoffen en mengsels, scheidingsmethoden, de bouw van een atoom, het periodiek systeem, en een reactievergelijking kloppend maken.' },
        { label: 'Havo 4', body: 'Rekenen met de mol, bindingen in en tussen moleculen, zouten en zoutoplossingen, en de eerste koolstofchemie. Sommige scholen beginnen dit jaar ook aan zuren en basen.' },
        { label: 'Havo 5', body: 'Titraties, redoxreacties en batterijen, kunststoffen, de chemie van het leven, en productieprocessen met blokschema en rendement.' },
        { label: 'Vwo 4', body: 'Chemisch rekenen, de soorten bindingen, naamgeving van koolstofverbindingen, formules van zouten, en wat een reactie sneller maakt.' },
        { label: 'Vwo 5', body: 'Rekenen aan evenwichten, sterke en zwakke zuren en basen, lewisstructuren en ruimtelijke bouw, elektronenoverdracht en reactiemechanismen.' },
        { label: 'Vwo 6', body: 'Additie- en condensatiepolymeren, analysetechnieken zoals chromatografie en massaspectrometrie, eiwitten en enzymen, en groene chemie in de industrie.' },
      ],
      note: orderNote,
    },
  },
  {
    slug: 'vmbo',
    title: 'Bijles voor VMBO in Groningen',
    kicker: 'Aangepast aan jouw niveau',
    intro:
      'Op het vmbo kunnen bèta vakken pittig zijn. Onze docenten kennen de methodes, begrijpen het tempo en leggen de stof toegankelijk uit - aangepast aan jouw niveau.',
    seoTitle: "Bèta bijles voor vmbo'ers",
    seoDescription:
      'Bijles voor vmbo leerlingen in Groningen. Wiskunde, natuurkunde en scheikunde - aangepast aan jouw niveau. ✓ Gratis proefles ✓ Aan huis',
    image: '/img/studenten.webp',
    imageAlt: 'Leerlingen aan tafel tijdens de bijles',
    seoParagraphs: [
      [{ text: 'Zoek je bijles vmbo in Groningen? Op het vmbo kunnen ' }, { text: 'wiskunde', to: '/bijles-wiskunde-groningen' }, { text: ', ' }, { text: 'natuurkunde', to: '/bijles-natuurkunde-groningen' }, { text: ' en ' }, { text: 'scheikunde', to: '/bijles-scheikunde-groningen' }, { text: ' pittige vakken zijn. De stof gaat snel en er wordt veel van je verwacht. Soms is wat extra uitleg precies wat je nodig hebt.' }],
      [{ text: 'Bij Bijles Bèta hebben we docenten die ervaring hebben met vmbo-leerlingen. Ze kennen de methodes, begrijpen het tempo en weten hoe ze de stof op een toegankelijke manier kunnen uitleggen.' }],
      [{ text: 'Vmbo basis, kader, gemengd of theoretisch - het maakt niet uit welke leerweg je volgt. Onze docenten passen de bijles aan op jouw niveau. We werken met jouw boeken en sluiten aan bij wat je op school leert. Geen ingewikkelde universitaire uitleg, maar praktische hulp die werkt.' }],
      [{ text: 'In een klas van 25 leerlingen is er niet altijd tijd voor persoonlijke aandacht. Bij bijles wel. Je docent heeft alle tijd om jouw vragen te beantwoorden en net zo lang uit te leggen tot je het snapt. De bijles is ' }, { text: 'aan huis', to: '/bijles-aan-huis-groningen' }, { text: ' in Groningen of op een openbare plek zoals de bibliotheek, op een moment dat jou uitkomt.' }],
      [{ text: 'Benieuwd of bijles vmbo iets voor jou is? Bekijk onze ' }, { text: 'tarieven', to: '/tarieven' }, { text: ' en start met een gratis proefles.' }],
    ],
  },
  {
    slug: 'havo',
    title: 'Bijles voor HAVO in Groningen',
    kicker: 'Van bovenbouw tot examenklas',
    intro:
      'De havo is een stevige opleiding. Van de overstap naar de bovenbouw tot je eindexamen - onze docenten kennen de uitdagingen en helpen je erdoorheen.',
    seoTitle: 'Havo bijles die werkt',
    seoDescription:
      'Bijles voor havo leerlingen in Groningen. Van 4 havo tot examenklas - onze RUG-studenten helpen je met wiskunde, natuurkunde en scheikunde. ✓ Gratis proefles',
    image: '/img/persoonlijk.webp',
    imageAlt: 'Docent legt de stof uit tijdens de bijles havo',
    seoParagraphs: [
      [{ text: 'Zoek je bijles havo in Groningen? De havo is een stevige opleiding. De bèta vakken vragen veel van je: abstracte concepten, complexe berekeningen en een flinke dosis doorzettingsvermogen. Soms heb je daar wat hulp bij nodig.' }],
      [{ text: 'Onze docenten kennen de havo goed. Veel van hen hebben zelf havo of vwo gedaan voordat ze aan de universiteit gingen studeren. Ze weten precies waar de uitdagingen liggen bij ' }, { text: 'wiskunde', to: '/bijles-wiskunde-groningen' }, { text: ', ' }, { text: 'natuurkunde', to: '/bijles-natuurkunde-groningen' }, { text: ' en ' }, { text: 'scheikunde', to: '/bijles-scheikunde-groningen' }, { text: '.' }],
      [{ text: 'De overstap naar de bovenbouw is groot. Opeens wordt er veel meer van je verwacht. ' }, { text: 'Wiskunde A', to: '/bijles-wiskunde-a-groningen' }, { text: ' of ' }, { text: 'wiskunde B', to: '/bijles-wiskunde-b-groningen' }, { text: ', natuurkunde, scheikunde - de stof wordt abstracter en de toetsen zwaarder. Wij helpen je door deze jaren heen. Met gerichte bijles bouwen we aan een stevige basis.' }],
      [{ text: 'Zit je in je examenjaar? Bekijk dan ook onze ' }, { text: 'examentraining', to: '/examentraining' }, { text: '. De bijles havo is ' }, { text: 'aan huis', to: '/bijles-aan-huis-groningen' }, { text: ' in Groningen, of op een openbare plek zoals de bibliotheek. Bekijk onze ' }, { text: 'tarieven', to: '/tarieven' }, { text: ' en start met een gratis proefles.' }],
    ],
  },
  {
    slug: 'vwo',
    title: 'Bijles voor VWO in Groningen',
    kicker: 'Uitdagende stof, begrijpelijk uitgelegd',
    intro:
      'Het vwo vraagt veel van je. De stof is abstract, het tempo hoog. Onze docenten studeren zelf bèta aan de RUG en maken de pittigste onderwerpen begrijpelijk.',
    seoTitle: 'VWO bijles van experts',
    seoDescription:
      'Bijles voor vwo leerlingen in Groningen. Wiskunde B, natuurkunde, scheikunde - onze RUG-studenten maken het begrijpelijk. ✓ Gratis proefles ✓ Aan huis',
    image: '/img/uitleg-b.webp',
    imageAlt: 'Docent legt de stof uit tijdens de bijles vwo',
    seoParagraphs: [
      [{ text: 'Zoek je bijles vwo in Groningen? Het vwo vraagt veel van je. De bèta vakken zijn abstract, de stof gaat diep en het tempo ligt hoog. Zelfs als je slim bent, kan het een uitdaging zijn om alles bij te houden.' }],
      [{ text: 'Onze docenten begrijpen dat als geen ander. Ze studeren zelf bèta aan de Rijksuniversiteit Groningen en hebben het vwo succesvol afgerond. Ze weten wat er van je wordt verwacht bij ' }, { text: 'wiskunde', to: '/bijles-wiskunde-groningen' }, { text: ', ' }, { text: 'natuurkunde', to: '/bijles-natuurkunde-groningen' }, { text: ' en ' }, { text: 'scheikunde', to: '/bijles-scheikunde-groningen' }, { text: '.' }],
      [{ text: 'Wiskunde B', to: '/bijles-wiskunde-b-groningen' }, { text: ' met integralen en differentiëren. Natuurkunde met relativiteit en kwantummechanica. Scheikunde met complexe organische reacties. De stof op vwo-niveau is pittig. Onze docenten zijn gewend om deze onderwerpen uit te leggen - ze kunnen het abstract maken concreet.' }],
      [{ text: 'Zit je in vwo 5 of 6? Bekijk dan ook onze ' }, { text: 'examentraining', to: '/examentraining' }, { text: ' voor gerichte examenvoorbereiding. De bijles vwo krijg je ' }, { text: 'aan huis', to: '/bijles-aan-huis-groningen' }, { text: ' in Groningen, of je spreekt af op een openbare plek zoals de bibliotheek. Bekijk onze ' }, { text: 'tarieven', to: '/tarieven' }, { text: ' en start met een gratis proefles.' }],
    ],
  },
  {
    slug: 'aan-huis',
    title: 'Bijles aan huis',
    metaTitle: 'Bijles aan Huis in Groningen - Bijles Bèta',
    kicker: 'Wij komen naar jou toe',
    intro:
      'Geen reistijd, geen gedoe. Onze docenten komen bij jou thuis in Groningen en omgeving. In je eigen vertrouwde omgeving leer je het beste.',
    seoTitle: 'Leren in je eigen omgeving',
    // The source page never had a meta description set — write one before shipping.
    seoDescription: '',
    image: '/img/fiets.webp',
    imageAlt: 'Docent op de fiets onderweg naar de bijles aan huis',
    seoParagraphs: [
      [{ text: 'Zoek je bijles aan huis in Groningen? Bij Bijles Bèta komen onze docenten naar jou toe. Geen reistijd naar een bijlesinstituut, geen wachten in een overvolle studiezaal. Gewoon thuis, aan je eigen bureau, met al je boeken binnen handbereik.' }],
      [{ text: 'Onze docenten geven bijles in ' }, { text: 'wiskunde', to: '/bijles-wiskunde-groningen' }, { text: ', ' }, { text: 'natuurkunde', to: '/bijles-natuurkunde-groningen' }, { text: ' en ' }, { text: 'scheikunde', to: '/bijles-scheikunde-groningen' }, { text: '. Ze zijn allemaal studenten aan de Rijksuniversiteit Groningen en komen uit de regio. Of je nu in het centrum woont, in Helpman, Paddepoel of een dorp in de omgeving - wij komen naar je toe. Komt het thuis niet uit? Dan kun je met je docent afspreken op een openbare plek, zoals de bibliotheek.' }],
      [{ text: 'Waarom bijles aan huis werkt? Je bent ontspannen in je eigen omgeving. Geen stress van een onbekende locatie. Je ouders kunnen eventueel meekijken hoe het gaat. En na de les kun je direct verder met je huiswerk - de docent heeft je net uitgelegd hoe het moet.' }],
      [{ text: 'Bijles aan huis is beschikbaar voor ' }, { text: 'vmbo', to: '/bijles-vmbo' }, { text: ', ' }, { text: 'havo', to: '/bijles-havo' }, { text: ' en ' }, { text: 'vwo', to: '/bijles-vwo' }, { text: ' leerlingen. Of je nu ' }, { text: 'wiskunde A', to: '/bijles-wiskunde-a-groningen' }, { text: ', ' }, { text: 'wiskunde B', to: '/bijles-wiskunde-b-groningen' }, { text: ' of een ander bèta vak volgt - wij hebben een passende docent.' }],
      [{ text: 'Bekijk onze ' }, { text: 'tarieven', to: '/tarieven' }, { text: ' of lees ' }, { text: 'hoe het werkt', to: '/zo-werkt-het' }, { text: '. We starten met een gratis proefles – vrijblijvend en zonder opzegtermijn.' }],
    ],
  },
  {
    slug: 'aan-huis-groningen',
    title: 'Bijles aan Huis in Groningen',
    kicker: 'Wij komen naar jou toe',
    intro:
      'Geen reistijd, geen gedoe. Onze docenten komen bij jou thuis in Groningen en omgeving. In je eigen vertrouwde omgeving leer je het beste.',
    seoTitle: 'Leren in je eigen omgeving',
    seoDescription:
      'Bijles aan huis in Groningen en omgeving. Onze RUG-studenten komen naar jou toe voor wiskunde, natuurkunde en scheikunde. ✓ Gratis proefles ✓ Geen reistijd',
    image: '/img/map.svg',
    imageAlt: 'Bijles aan huis in heel Groningen',
    seoParagraphs: [
      [{ text: 'Zoek je bijles aan huis in Groningen? Bij Bijles Bèta komen onze docenten naar jou toe. Geen reistijd naar een bijlesinstituut, geen wachten in een overvolle studiezaal. Gewoon thuis, aan je eigen bureau, met al je boeken binnen handbereik.' }],
      [{ text: 'Onze docenten geven bijles in ' }, { text: 'wiskunde', to: '/bijles-wiskunde-groningen' }, { text: ', ' }, { text: 'natuurkunde', to: '/bijles-natuurkunde-groningen' }, { text: ' en ' }, { text: 'scheikunde', to: '/bijles-scheikunde-groningen' }, { text: '. Ze zijn allemaal studenten aan de Rijksuniversiteit Groningen en komen uit de regio. Of je nu in het centrum woont, in Helpman, Paddepoel of een dorp in de omgeving - wij komen naar je toe. Komt het thuis niet uit? Dan kun je met je docent afspreken op een openbare plek, zoals de bibliotheek.' }],
      [{ text: 'Waarom bijles aan huis werkt? Je bent ontspannen in je eigen omgeving. Geen stress van een onbekende locatie. Je ouders kunnen eventueel meekijken hoe het gaat. En na de les kun je direct verder met je huiswerk - de docent heeft je net uitgelegd hoe het moet.' }],
      [{ text: 'Bijles aan huis is beschikbaar voor ' }, { text: 'vmbo', to: '/bijles-vmbo' }, { text: ', ' }, { text: 'havo', to: '/bijles-havo' }, { text: ' en ' }, { text: 'vwo', to: '/bijles-vwo' }, { text: ' leerlingen. Of je nu ' }, { text: 'wiskunde A', to: '/bijles-wiskunde-a-groningen' }, { text: ', ' }, { text: 'wiskunde B', to: '/bijles-wiskunde-b-groningen' }, { text: ' of een ander bèta vak volgt - wij hebben een passende docent.' }],
      [{ text: 'Bekijk onze ' }, { text: 'tarieven', to: '/tarieven' }, { text: ' of lees ' }, { text: 'hoe het werkt', to: '/zo-werkt-het' }, { text: '. We starten met een gratis proefles – vrijblijvend en zonder opzegtermijn.' }],
    ],
  },
  {
    slug: 'aan-huis-utrecht',
    title: 'Bijles aan huis Utrecht',
    metaTitle: 'Bijles wiskunde, natuurkunde en scheikunde in Utrecht | Bijles Bèta',
    kicker: 'Geen reistijd, geen gedoe.',
    // The source page's hero intro was generic placeholder copy; this one
    // says what the page is about, in words the campaign pages already use.
    intro:
      'Bijles wiskunde, natuurkunde en scheikunde in Utrecht, bij jou thuis of op een openbare plek, van universitaire bèta-studenten. Wekelijks op een vast moment, en de proefles is gratis.',
    seoTitle: 'Bijles aan huis in Utrecht',
    seoDescription:
      'Bijles aan huis in Utrecht voor wiskunde, natuurkunde en scheikunde. Ervaren bètastudenten aan huis, wekelijks op een vast moment. Plan nu een proefles!',
    image: '/img/fiets.webp',
    imageAlt: 'Docent op de fiets onderweg naar de bijles aan huis in Utrecht',
    seoParagraphs: [
      [{ text: 'Zoek je bijles aan huis in Utrecht? Bij Bijles Bèta komen onze docenten naar jou toe. Geen reistijd naar een bijlesinstituut, geen wachten in een overvolle studiezaal. Gewoon thuis, aan je eigen bureau, met al je boeken binnen handbereik.' }],
      [{ text: 'Waarom bijles aan huis werkt? Je bent ontspannen in je eigen omgeving. Geen stress van een onbekende locatie. Je ouders kunnen eventueel meekijken hoe het gaat. En na de les kun je direct verder met je huiswerk - de docent heeft je net uitgelegd hoe het moet. Is het thuis te druk? Dan kan de les ook op een openbare plek, zoals de bibliotheek.' }],
      [{ text: 'In Utrecht geven we bijles ' }, { text: 'wiskunde', to: '/bijles-wiskunde-utrecht' }, { text: ', ' }, { text: 'wiskunde B', to: '/bijles-wiskunde-b-utrecht' }, { text: ', ' }, { text: 'natuurkunde', to: '/bijles-natuurkunde-utrecht' }, { text: ' en ' }, { text: 'scheikunde', to: '/bijles-scheikunde-utrecht' }, { text: '. Heb je een U-pas? Dan kun je de bijles ' }, { text: 'met je U-pas-tegoed betalen', to: '/u-pas' }, { text: '.' }],
      [{ text: 'Bijles aan huis is beschikbaar voor ' }, { text: 'vmbo', to: '/bijles-vmbo' }, { text: ', ' }, { text: 'havo', to: '/bijles-havo' }, { text: ' en ' }, { text: 'vwo', to: '/bijles-vwo' }, { text: ' leerlingen. Of je nu wiskunde A, ' }, { text: 'wiskunde B', to: '/bijles-wiskunde-b-utrecht' }, { text: ' of een ander bèta vak volgt - wij hebben een passende docent.' }],
      [{ text: 'Bekijk onze ' }, { text: 'tarieven', to: '/tarieven' }, { text: ' of lees ' }, { text: 'hoe het werkt', to: '/zo-werkt-het' }, { text: '. We starten met een gratis proefles!' }],
    ],
    faqs: utrechtFaqs(),
  },
  /*
    The Utrecht subject pages. Added in December 2026 because Search Console
    showed /bijles-aan-huis-utrecht/ carrying every Utrecht query alone
    (docs/SEO.md). Each has its own copy, its own per-year list and the
    Utrecht questions; none is a Groningen page with the city swapped, which
    is what Google's doorway policy is about. Don't add a city this way
    without content of its own.
  */
  {
    slug: 'wiskunde-utrecht',
    title: 'Bijles Wiskunde in Utrecht',
    kicker: 'Wiskunde bijles aan huis in Utrecht',
    intro:
      'Bijles wiskunde in Utrecht, thuis of op een openbare plek, van de brugklas tot het eindexamen. Een universitaire bèta-student legt het uit tot het klikt, elke week op een vast moment.',
    seoTitle: 'Van achterstand naar overzicht',
    seoDescription:
      'Bijles wiskunde in Utrecht, thuis of op een openbare plek. Universitaire bèta-studenten helpen met wiskunde in de onderbouw, wiskunde A en wiskunde B. ✓ Gratis proefles',
    image: '/img/uitleg-b.webp',
    imageAlt: 'Docent legt wiskunde uit tijdens de bijles',
    seoParagraphs: [
      [{ text: 'Zoek je bijles wiskunde in Utrecht? Wiskunde bouwt elk hoofdstuk voort op het vorige. Wie in klas 2 de vergelijkingen niet goed onder de knie krijgt, loopt in klas 3 vast bij kwadratische verbanden. Daarom zoeken onze docenten eerst uit waar het gat zit, en beginnen ze daar.' }],
      [{ text: 'De bijles is 1-op-1, bij jou thuis in Utrecht of op een openbare plek zoals de bibliotheek. Je docent werkt met het boek en de planning van school, en oefent vooral veel: wiskunde leer je door opgaven te maken, niet door ze na te lezen. In de bovenbouw helpen we met wiskunde A en met ' }, { text: 'wiskunde B', to: '/bijles-wiskunde-b-utrecht' }, { text: '.' }],
      [{ text: 'Loopt je kind ook vast bij een ander bètavak? Dezelfde docent kan vaak ook ' }, { text: 'natuurkunde', to: '/bijles-natuurkunde-utrecht' }, { text: ' of ' }, { text: 'scheikunde', to: '/bijles-scheikunde-utrecht' }, { text: ' meenemen. In onze ' }, { text: 'kennisbank', to: '/kennisbank' }, { text: ' leggen onze docenten onderwerpen uit met een voorbeeldvraag, bijvoorbeeld ' }, { text: 'lineaire verbanden', to: '/kennisbank/lineaire-verbanden' }, { text: ' en ' }, { text: 'rekenen met procenten', to: '/kennisbank/rekenen-met-procenten' }, { text: '.' }],
      [{ text: 'Bekijk onze ' }, { text: 'tarieven', to: '/tarieven' }, { text: ' of lees meer over ' }, { text: 'bijles aan huis in Utrecht', to: '/bijles-aan-huis-utrecht' }, { text: '. We starten altijd met een gratis proefles.' }],
    ],
    levels: {
      title: 'Wiskunde per leerjaar',
      items: [
        { label: 'Klas 1 en 2', body: 'Rekenen met breuken en negatieve getallen, letterrekenen, lineaire verbanden en de eerste vergelijkingen.' },
        { label: 'Klas 3', body: 'Kwadratische verbanden, ontbinden in factoren, de stelling van Pythagoras, goniometrie en de keuze tussen wiskunde A en B.' },
        { label: 'Havo 4 en 5', body: 'Wiskunde A met statistiek, verbanden en veranderingen, of wiskunde B met differentiëren, goniometrie en meetkunde met coördinaten.' },
        { label: 'Vwo 4, 5 en 6', body: 'Wiskunde A met statistiek en kansrekening, of wiskunde B met differentiëren, integreren, goniometrie en logaritmen.' },
      ],
    },
    faqs: utrechtFaqs('wiskunde'),
  },
  {
    slug: 'wiskunde-b-utrecht',
    title: 'Bijles Wiskunde B in Utrecht',
    kicker: 'Wiskunde B bijles aan huis in Utrecht',
    intro:
      'Bijles wiskunde B in Utrecht, thuis of op een openbare plek, voor havo 4 en 5 en vwo 4 tot en met 6. Van een universitaire bèta-student die differentiëren en integreren dagelijks gebruikt.',
    seoTitle: 'Wiskunde B, stap voor stap',
    seoDescription:
      'Bijles wiskunde B in Utrecht voor havo en vwo. Differentiëren, integreren en goniometrie, uitgelegd door universitaire bèta-studenten. Thuis of op een openbare plek. ✓ Gratis proefles',
    image: '/img/bord.webp',
    imageAlt: 'Docent werkt een wiskunde B-opgave uit op het bord',
    seoParagraphs: [
      [{ text: 'Zoek je bijles wiskunde B in Utrecht? Wiskunde B is een vak waar veel leerlingen in de bovenbouw op vastlopen. Het tempo ligt hoog en elke toets vraagt om algebra die vlot en zonder fouten moet gaan. Eén gemist hoofdstuk werkt door in alles wat erna komt.' }],
      [{ text: 'Onze docenten studeren zelf een bèta-studie en gebruiken deze wiskunde elke dag. Ze beginnen bij het idee achter een regel: wat is een afgeleide, en waarom werkt de kettingregel zo? Daarna volgt het oefenen, eerst met opgaven uit het boek en richting het examen met oude examenopgaven op tijd.' }],
      [{ text: 'In onze kennisbank staan uitgewerkte voorbeelden van precies deze stof: ' }, { text: 'wat een afgeleide betekent', to: '/kennisbank/afgeleide-functies' }, { text: ', ' }, { text: 'technieken voor differentiëren', to: '/kennisbank/technieken-voor-differentieren' }, { text: ' en ' }, { text: 'substitutie', to: '/kennisbank/substitutie' }, { text: '. Twijfelt je kind nog tussen wiskunde A en B? Lees dan ' }, { text: 'wiskunde A of B kiezen', to: '/kennisbank/wiskunde-a-of-b' }, { text: '.' }],
      [{ text: 'De bijles is 1-op-1, ' }, { text: 'bij jou thuis in Utrecht', to: '/bijles-aan-huis-utrecht' }, { text: ' of op een openbare plek, bijvoorbeeld in de bibliotheek. Bekijk onze ' }, { text: 'tarieven', to: '/tarieven' }, { text: ' en start met een gratis proefles. Zoek je hulp bij wiskunde in de onderbouw of bij wiskunde A? Kijk dan bij ' }, { text: 'bijles wiskunde in Utrecht', to: '/bijles-wiskunde-utrecht' }, { text: '.' }],
    ],
    levels: {
      title: 'Wiskunde B per leerjaar',
      items: [
        { label: 'Havo 4', body: 'Functies en grafieken, vergelijkingen oplossen, de eerste afgeleiden en meetkunde met lijnen en cirkels.' },
        { label: 'Havo 5', body: 'Differentiëren met de kettingregel, goniometrische functies, exponenten en logaritmen, en oefenen met oude examens.' },
        { label: 'Vwo 4', body: 'Algebraïsche vaardigheden, functies en hun grafieken, de afgeleide en de eerste goniometrie.' },
        { label: 'Vwo 5', body: 'Product-, quotiënt- en kettingregel, exponentiële en logaritmische functies, integreren en meetkunde met vectoren.' },
        { label: 'Vwo 6', body: 'Integralen toepassen, goniometrische formules, bewijzen en de voorbereiding op het centraal examen.' },
      ],
    },
    faqs: utrechtFaqs('wiskunde B'),
  },
  {
    slug: 'natuurkunde-utrecht',
    title: 'Bijles Natuurkunde in Utrecht',
    kicker: 'Natuurkunde bijles aan huis in Utrecht',
    intro:
      'Bijles natuurkunde in Utrecht, thuis of op een openbare plek, voor klas 3 tot en met het eindexamen. Eerst begrijpen wat er gebeurt, dan pas de formule: zo leggen onze bèta-studenten het uit.',
    seoTitle: 'Eerst het plaatje, dan de formule',
    seoDescription:
      'Bijles natuurkunde in Utrecht, thuis of op een openbare plek. Krachten, elektriciteit, golven en straling, uitgelegd door universitaire bèta-studenten. ✓ Gratis proefles',
    image: '/img/natuurkunde.webp',
    imageAlt: 'Bijles natuurkunde aan huis',
    seoParagraphs: [
      [{ text: 'Zoek je bijles natuurkunde in Utrecht? Bij natuurkunde gaat het zelden mis op het rekenen zelf. Het gaat mis in de stap ervoor: welke formule hoort bij deze situatie, en welke gegevens heb ik nodig? Leerlingen die dat niet zien, leren formules uit hun hoofd en raken de draad kwijt zodra een opgave anders is gesteld.' }],
      [{ text: 'Onze docenten beginnen daarom met een schets van wat er gebeurt: welke krachten werken er, waar gaat de energie heen? Daarna komt de formule, en het werken met Binas en eenheden. Die aanpak oefenen ze net zo lang tot je kind hem zelf toepast, ook op een toets.' }],
      [{ text: 'In onze kennisbank leggen onze docenten onderwerpen uit met een voorbeeldvraag, zoals ' }, { text: 'de drie wetten van Newton', to: '/kennisbank/wetten-van-newton' }, { text: ', ' }, { text: 'snelheid en versnelling', to: '/kennisbank/snelheid-en-versnelling' }, { text: ' en ' }, { text: 'radioactief verval', to: '/kennisbank/radioactief-verval' }, { text: '. Natuurkunde leunt zwaar op wiskunde; waar dat nodig is, neemt je docent ook ' }, { text: 'wiskunde B', to: '/bijles-wiskunde-b-utrecht' }, { text: ' mee.' }],
      [{ text: 'De bijles is 1-op-1. Je docent komt ' }, { text: 'bij jou thuis in Utrecht', to: '/bijles-aan-huis-utrecht' }, { text: ', of jullie spreken af op een openbare plek zoals de bibliotheek. Bekijk onze ' }, { text: 'tarieven', to: '/tarieven' }, { text: ' en start met een gratis proefles.' }],
    ],
    levels: {
      title: 'Natuurkunde per leerjaar',
      items: [
        { label: 'Klas 3', body: 'Krachten en beweging, elektriciteit, energie en licht, en het werken met formules en eenheden.' },
        { label: 'Havo 4 en 5', body: 'Beweging en krachten, energie en arbeid, elektrische schakelingen, trillingen en golven, straling en het examen.' },
        { label: 'Vwo 4, 5 en 6', body: 'Mechanica, cirkelbewegingen en gravitatie, elektrische en magnetische velden, golven, straling en quantumverschijnselen.' },
      ],
    },
    faqs: utrechtFaqs('natuurkunde'),
  },
  {
    slug: 'scheikunde-utrecht',
    title: 'Bijles Scheikunde in Utrecht',
    kicker: 'Scheikunde bijles aan huis in Utrecht',
    intro:
      'Bijles scheikunde in Utrecht, thuis of op een openbare plek, voor klas 3 tot en met het eindexamen. Molrekenen, reactievergelijkingen en zuren en basen, stap voor stap opgebouwd door een universitaire bèta-student.',
    seoTitle: 'Scheikunde met een vaste aanpak',
    seoDescription:
      'Bijles scheikunde in Utrecht, thuis of op een openbare plek. Molrekenen, reactievergelijkingen, zuren en basen: universitaire bèta-studenten bouwen het stap voor stap op. ✓ Gratis proefles',
    image: '/img/lab.webp',
    imageAlt: 'Bijles scheikunde aan huis',
    seoParagraphs: [
      [{ text: 'Zoek je bijles scheikunde in Utrecht? Scheikunde begint in klas 3 als een nieuw vak en stapelt daarna snel: zonder reactievergelijkingen geen molrekenen, en zonder molrekenen geen zuren en basen of evenwichten. Wie vroeg een stap mist, merkt dat pas goed in de bovenbouw.' }],
      [{ text: 'Onze docenten geven rekenopgaven een vaste volgorde: reactievergelijking, molverhouding, omrekenen. Wie die volgorde beheerst, kan een onbekende opgave zelf aanpakken. Daarnaast leren ze je kind snel de weg in Binas, zodat er op een toets geen tijd verloren gaat met zoeken.' }],
      [{ text: 'In onze kennisbank staan uitgewerkte voorbeelden van ' }, { text: 'molberekeningen', to: '/kennisbank/molberekeningen' }, { text: ', ' }, { text: 'reactievergelijkingen', to: '/kennisbank/reactievergelijkingen' }, { text: ' en ' }, { text: 'pH-berekeningen', to: '/kennisbank/ph-berekeningen' }, { text: '. Heeft je kind ook moeite met ' }, { text: 'natuurkunde', to: '/bijles-natuurkunde-utrecht' }, { text: ' of ' }, { text: 'wiskunde', to: '/bijles-wiskunde-utrecht' }, { text: '? Dat kan vaak bij dezelfde docent.' }],
      [{ text: 'De bijles is 1-op-1 en kan ' }, { text: 'bij jou thuis in Utrecht', to: '/bijles-aan-huis-utrecht' }, { text: ', maar ook op een openbare plek zoals de bibliotheek. Bekijk onze ' }, { text: 'tarieven', to: '/tarieven' }, { text: ' en start met een gratis proefles.' }],
    ],
    levels: {
      title: 'Scheikunde per leerjaar',
      items: [
        { label: 'Klas 3', body: 'Stoffen en hun eigenschappen, atomen en moleculen, en de eerste reactievergelijkingen.' },
        { label: 'Havo 4 en 5', body: 'Molrekenen, zouten, zuren en basen, redoxreacties, koolstofchemie en het examen.' },
        { label: 'Vwo 4, 5 en 6', body: 'Molrekenen en evenwichten, zuren en basen met pH-berekeningen, redox en elektrochemie, reactiemechanismen en polymeren.' },
      ],
    },
    faqs: utrechtFaqs('scheikunde'),
  },
]

/** Look up a landing page by its route slug; `undefined` when unknown. */
export function findLanding(slug: string) {
  return landings.find((item) => item.slug === slug)
}

/** The promises under the landing hero — shorter than the homepage's three. */
export const landingPromises = [
  '22+ bijles-docenten beschikbaar',
  'Kwalitatieve bijles',
  'Efficiënt en doelgericht',
] as const

export const landingHeroForm = {
  kicker: 'Gratis proefles?',
  title: 'Claim je eerste gratis proefles.',
  body: 'Zet de eerste stap in de investering voor jezelf, of je kind. De eerste proefles is altijd 100% gratis!',
} as const

/** The "Easy as 1,2,3…" band. */
export const landingSteps = {
  kicker: 'Onze werkwijze',
  title: 'Easy as 1,2,3…',
  items: [
    {
      label: 'Stap 1.',
      title: 'Proefles',
      body: 'Leer je docent kennen en maak samen een plan voor de bijles.',
      image: '/img/proefles.webp',
      alt: 'Twee leerlingen werken samen tijdens de proefles',
    },
    {
      label: 'Stap 2.',
      title: 'Kies het juiste pakket',
      body: 'Bepaal samen met je docent hoeveel bijlessen je nodig hebt en kies het juiste pakket.',
      image: '/img/bord.webp',
      alt: 'Docent werkt een natuurkundeopgave uit op het bord',
    },
    {
      label: 'Stap 3.',
      title: 'Wordt een Bèta pro',
      body: 'Ontdek hoe de bijles jou laat zien hoe leuk de bèta vakken eigenlijk zijn.',
      image: '/img/fiets.webp',
      alt: 'Docent op de fiets onderweg naar de bijles',
    },
  ],
} as const

/** The route for a landing page, e.g. `/bijles-wiskunde-groningen`. */
export function landingPath(slug: string) {
  return `/bijles-${slug}`
}
