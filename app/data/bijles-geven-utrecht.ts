/**
 * `/bijles-geven-utrecht`: the page for bèta students who want to give bijles
 * in Utrecht. `/docent-worden` is the general page and speaks to Groningen in
 * its description; this one answers what a student in Utrecht asks, and mounts
 * the same `ApplicationForm`.
 *
 * Three rules for the copy:
 *
 * - **No amounts and no promises.** Everything about us restates something
 *   another page already says (`werkenBij`, `/u-pas`, the campaign pages).
 * - **Docenten are not employed by us**, so none of the vocabulary of
 *   employment: see the note on `/docent-worden` in CLAUDE.md.
 * - **Its own text.** Don't paste a block over from `/docent-worden`; two
 *   pages that differ in a place name are what Google calls doorways.
 */
export const bijlesGevenUtrecht = {
  seoTitle: 'Bijles geven in Utrecht',
  seoDescription:
    'Studeer je een bètavak in Utrecht en wil je bijles geven? Help scholieren met wiskunde, natuurkunde of scheikunde, op tijden die je zelf afspreekt. Meld je aan.',
  hero: {
    title: 'Bijles geven in Utrecht',
    intro:
      'Volg je een bèta-studie in Utrecht? Dan kun je naast je colleges middelbare scholieren in de stad helpen met wiskunde, natuurkunde of scheikunde. Je spreekt zelf met je leerling af waar en wanneer.',
    promises: [
      'Eén leerling tegelijk, geen groep',
      'Jij kiest je vakken en je tijden',
      'Ook als je nog nooit bijles hebt gegeven',
    ],
    cta: 'Meld je aan',
    image: '/img/studenten.webp',
    imageAlt: 'Een docent en een leerling werken samen aan een opgave',
  },
  about: {
    kicker: 'Bijles Bèta in Utrecht',
    title: 'Van Groningen naar Utrecht',
    paragraphs: [
      [
        { text: 'Sinds 2017 geven studenten via Bijles Bèta bijles in Groningen. Die ervaring nemen we mee naar Utrecht. Het bedrijf wordt gerund door studenten, dus we weten hoe een tentamenweek eruitziet en de lijntjes zijn kort.' },
      ],
      [
        { text: 'Je helpt leerlingen van het vmbo, de havo en het vwo. Wat ze vragen loopt uiteen: de een zit vast op vergelijkingen in klas 2, de ander op integralen in het examenjaar. Benieuwd wat er per klas langskomt? Kijk bij ' },
        { text: 'wiskunde', to: '/bijles-wiskunde-utrecht' },
        { text: ', ' },
        { text: 'wiskunde B', to: '/bijles-wiskunde-b-utrecht' },
        { text: ', ' },
        { text: 'natuurkunde', to: '/bijles-natuurkunde-utrecht' },
        { text: ' en ' },
        { text: 'scheikunde', to: '/bijles-scheikunde-utrecht' },
        { text: '.' },
      ],
      [
        { text: 'Is de stof van school wat weggezakt? In onze ' },
        { text: 'kennisbank', to: '/kennisbank' },
        { text: ' leggen docenten onderwerpen uit met uitgewerkte voorbeelden. Handig om een les mee voor te bereiden.' },
      ],
    ] as { text: string, to?: string }[][],
  },
  lesson: {
    kicker: 'In de praktijk',
    title: 'Zo ziet bijles geven eruit',
    items: [
      {
        title: 'Waar',
        body: 'Bij de leerling thuis of op een openbare plek, zoals de bibliotheek. Leerlingen met een U-pas krijgen hun bijles op Utrecht Science Park.',
      },
      {
        title: 'Wanneer',
        body: 'Je spreekt met je leerling een vast moment in de week af, op een dag en tijd die jullie allebei past.',
      },
      {
        title: 'Wat',
        body: 'Je werkt met het boek en de planning van school. Je zoekt uit waar het misgaat, legt het uit en laat je leerling vooral zelf opgaven maken.',
      },
      {
        title: 'Met wie',
        body: 'Eén leerling, vaak voor langere tijd. Loop je ergens tegenaan, dan kun je terecht bij docenten die het al langer doen.',
      },
    ],
  },
  steps: {
    kicker: 'Zo begin je',
    title: 'Van aanmelding naar je eerste leerling',
    items: [
      { title: 'Vul het formulier in', body: 'Je vertelt wat je studeert, welke vakken je wilt geven en waarom. Je cv stuur je mee.' },
      { title: 'We maken kennis', body: 'Je hoort binnen een paar werkdagen van ons. In een gesprek bespreken we wat je zoekt en stel jij je vragen.' },
      { title: 'De eerste les is een proefles', body: 'Je leert je leerling kennen en maakt samen een plan. Daarna beslist de leerling of jullie doorgaan.' },
    ],
  },
  apply: {
    kicker: 'Aanmelden',
    title: 'Bijles geven in Utrecht? Meld je aan',
    body: 'Het formulier bestaat uit twee korte stappen. Houd je cv bij de hand, als pdf of Word-bestand.',
    general: { text: 'Woon of studeer je in Groningen? Lees dan', label: 'docent worden bij Bijles Bèta', to: '/docent-worden' },
  },
  faqs: [
    {
      question: 'Heb ik ervaring nodig om bijles te geven?',
      lead: 'Nee.',
      answer: 'Vakkennis en motivatie zijn genoeg. Ervaren docenten denken met je mee als je daar behoefte aan hebt.',
    },
    {
      question: 'Moet ik een bèta-studie volgen?',
      lead: 'Ja.',
      answer: 'Al onze docenten volgen een bèta-studie aan de universiteit. In het formulier vul je in wat je studeert en welke vakken je wilt geven.',
    },
    {
      question: 'Waar geef ik de bijles in Utrecht?',
      lead: 'Bij de leerling thuis of op een openbare plek.',
      answer: 'Dat spreek je samen af. Een bibliotheek kan bijvoorbeeld ook. Bijles die met een U-pas wordt betaald, is op Utrecht Science Park.',
    },
    {
      question: 'Krijg ik een vergoeding?',
      lead: 'Ja, voor elk uur bijles dat je geeft.',
      answer: 'Vraag er gerust naar als we kennismaken, dan leggen we uit hoe het werkt.',
    },
    {
      question: 'Kan ik bijles geven combineren met mijn studie?',
      lead: 'Ja.',
      answer: 'Je bepaalt zelf wie je helpt, en spreekt zelf af waar en wanneer. Zo houd je ruimte voor colleges en tentamens.',
    },
  ],
} as const
