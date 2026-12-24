import type { Article, Run } from '~/data/kennisbank'
import { looseLesson, ORGANISATION_AUTHOR, pricingPlans } from '~/data/site'

/**
 * The kennisbank's articles for parents — the `Voor ouders` category.
 *
 * Everything else in the kennisbank explains a piece of subject matter to a
 * pupil. These answer what a parent types into a search engine or asks an
 * assistant before there is a pupil at all: what bijles costs, whether it is
 * needed, which wiskunde to choose, who helps pay. Search Console showed the
 * site had no page for any of them (docs/SEO.md, December 2026).
 *
 * Three rules these are written to, and should stay on:
 *
 * - **The answer comes first.** Each opens on a paragraph that answers the
 *   title's question and can be read on its own, because that paragraph is
 *   what a search result or an AI answer quotes.
 * - **Nothing about us is new here.** Prices are read off `pricingPlans` and
 *   `looseLesson`; everything else about Bijles Bèta restates what another
 *   page already says. A claim that isn't elsewhere on the site doesn't
 *   belong in one of these either.
 * - **Every fact about somebody else's rules has its source linked beside
 *   it**, read on the date in docs/SEO.md. Schemes change per year: re-read
 *   the sources before editing a figure, and never quote one from memory.
 *
 * They are signed `Bijles Bèta` rather than one docent, since no docent wrote
 * them. Put a name on one only once that person has read it.
 */

const link = (text: string, href: string): Run => ({ text, link: href })
const strong = (text: string): Run => ({ text, bold: true })

const rates = pricingPlans.map((plan) => plan.price)
const lowestRate = Math.min(...rates)
const highestRate = Math.max(...rates)

/** The packages as "4, 8 of 12", smallest first, from the plans' own labels. */
const packageHours = pricingPlans
  .map((plan) => Number(/\d+/.exec(plan.hoursLabel)?.[0]))
  .sort((a, b) => a - b)

/** The plans from the smallest package up, for the price table. */
const plansBySize = [...pricingPlans].sort((a, b) => b.price - a.price)
const smallestPlan = plansBySize[0]!

/** The day the outside sources below were read; shown under the article that leans on them. */
const SOURCES_READ = '16 december 2026'

/** The day the prices of others in `wat-kost-bijles` were read. */
const PRICES_READ = '24 december 2026'

const drafts: Article[] = [
  {
    slug: 'heeft-mijn-kind-bijles-nodig',
    title: 'Heeft mijn kind bijles nodig? Zes signalen',
    tags: ['Voor ouders'],
    excerpt:
      'Bijles is zinvol als je kind de stof ondanks inzet niet begrijpt en dat langer duurt dan één toets. Zes signalen, en wat je eerst zelf kunt doen.',
    author: ORGANISATION_AUTHOR,
    publishedAt: '2026-12-16',
    readingMinutes: 0,
    wordCount: 0,
    coverImage: '/img/bord.webp',
    coverAlt: 'Docent werkt een opgave uit op het schoolbord',
    body: [
      {
        type: 'paragraph',
        text: [
          'Bijles is zinvol als je kind de stof ondanks inzet niet begrijpt, en dat langer duurt dan één slechte toets. Eén onvoldoende zegt weinig. Een vak dat hoofdstuk na hoofdstuk verder wegzakt, zegt veel. Zeker bij wiskunde, natuurkunde en scheikunde: daar bouwt elk hoofdstuk voort op het vorige, dus een gat wordt vanzelf groter.',
        ],
      },
      { type: 'heading', text: 'Zes signalen dat bijles kan helpen' },
      {
        type: 'list',
        ordered: true,
        items: [
          [strong('De cijfers zakken over meerdere toetsen.'), ' Niet één uitschieter, maar een lijn naar beneden in hetzelfde vak.'],
          [strong('Het huiswerk voor dat ene vak wordt uitgesteld.'), ' De andere vakken gaan gewoon, dit vak blijft liggen.'],
          [strong('“Ik snap er niks van.”'), ' Je kind kan niet meer aanwijzen wat het niet snapt. Dan is de draad al een tijd kwijt.'],
          [strong('Veel leren, weinig resultaat.'), ' Uren aan het bureau en toch een onvoldoende. De manier van leren past dan niet bij het vak.'],
          [strong('De vakdocent of mentor begint erover.'), ' Zij zien je kind elke week in de les en vergelijken met de rest van de klas.'],
          [strong('Er komt een overgang aan.'), ' De stap naar de bovenbouw, de profielkeuze of het examenjaar. Een achterstand weegt daar zwaarder.'],
        ],
      },
      { type: 'heading', text: 'Wat je eerst zelf kunt doen' },
      {
        type: 'paragraph',
        text: [
          'Begin bij school. De vakdocent weet meestal precies waar het misgaat, en veel scholen hebben steunlessen of een inloopuur. Vraag daarnaast de laatste toetsen op en kijk samen waar de punten verloren gaan: bij de eerste stap van een opgave, bij het rekenwerk, of door tijdnood?',
        ],
      },
      {
        type: 'paragraph',
        text: [
          'Kijk ook hoe je kind leert. Bij bètavakken is doorlezen en markeren niet genoeg; de stof beklijft pas door opgaven te maken. In ',
          link('Effectief leren voor je wiskundetoets', '/kennisbank/effectief-leren-voor-je-wiskundetoets'),
          ' staat hoe een goede leerweek eruitziet.',
        ],
      },
      { type: 'heading', text: 'Wanneer helpt bijles, en wanneer niet?' },
      {
        type: 'paragraph',
        text: [
          'Bijles helpt als het probleem begrip is: je kind wil wel, maar komt er met de uitleg in de klas niet uit. Een docent die 1-op-1 de tijd neemt, vindt het gat en legt het op een andere manier uit. Het helpt het meest als je kind tussen de lessen door zelf oefent.',
        ],
      },
      {
        type: 'paragraph',
        text: [
          'Bijles helpt minder als het probleem plannen of motivatie is. Een kind dat de stof wel kan volgen maar het huiswerk niet maakt, heeft meer aan structuur dan aan extra uitleg. Het verschil staat in ',
          link('Bijles of huiswerkbegeleiding?', '/kennisbank/bijles-of-huiswerkbegeleiding'),
          '.',
        ],
      },
      { type: 'heading', text: 'Wanneer begin je?' },
      {
        type: 'paragraph',
        text: [
          'Zodra je een lijn ziet, niet pas vlak voor de toetsweek. Een achterstand van één hoofdstuk is in een paar weken ingelopen. Een achterstand van een half jaar kost een half jaar. Houd er ook rekening mee dat het rond de toetsweken en de examens overal druk is: bij ons is januari tot en met mei het hoogseizoen, en dan kan het langer duren voordat er een docent vrij is.',
        ],
      },
      { type: 'heading', text: 'Eerst proberen met een proefles' },
      {
        type: 'paragraph',
        text: [
          'Twijfel je nog? Bij Bijles Bèta is de eerste les een gratis proefles. Je kind maakt kennis met de docent en samen maken ze een plan. Je zit daarna nergens aan vast. We geven bijles in wiskunde, natuurkunde en scheikunde, thuis of op een openbare plek zoals de bibliotheek, in ',
          link('Groningen', '/bijles-aan-huis-groningen'),
          ' en ',
          link('Utrecht', '/bijles-aan-huis-utrecht'),
          '. ',
          link('Plan een gratis proefles', '/aanmelden'),
          ' of lees eerst ',
          link('wat bijles kost', '/kennisbank/wat-kost-bijles'),
          '.',
        ],
      },
    ],
  },
  {
    slug: 'bijles-of-huiswerkbegeleiding',
    title: 'Bijles of huiswerkbegeleiding: wat is het verschil?',
    tags: ['Voor ouders'],
    excerpt:
      'Bijles is uitleg in één vak dat je kind niet begrijpt. Huiswerkbegeleiding helpt met plannen en aan het werk blijven. Zo kies je wat bij je kind past.',
    author: ORGANISATION_AUTHOR,
    publishedAt: '2026-12-16',
    readingMinutes: 0,
    wordCount: 0,
    coverImage: '/img/studenten.webp',
    coverAlt: 'Leerlingen aan tafel tijdens de bijles',
    body: [
      {
        type: 'paragraph',
        text: [
          'Bijles is extra uitleg in één vak waarvan je kind de stof niet begrijpt. Huiswerkbegeleiding is een vaste plek en een vaste tijd om huiswerk te maken, met hulp bij plannen en overhoren. Snapt je kind de stof niet, dan heeft het bijles nodig. Komt het huiswerk niet af terwijl de stof wel te volgen is, dan past huiswerkbegeleiding beter.',
        ],
      },
      { type: 'heading', text: 'Wat is bijles?' },
      {
        type: 'paragraph',
        text: [
          'Bij bijles legt iemand die het vak goed beheerst de stof opnieuw uit, in het tempo van je kind. Het gaat om de inhoud: waarom werkt deze formule zo, hoe pak je deze opgave aan? Bijles is meestal 1-op-1 en gaat over één vak, of over een paar vakken die bij elkaar horen. Bij ons is dat één tot drie uur per week: de pakketten zijn ',
          `${packageHours.slice(0, -1).join(', ')} of ${packageHours.at(-1)}`,
          ' uur per periode van vier lesweken.',
        ],
      },
      { type: 'heading', text: 'Wat is huiswerkbegeleiding?' },
      {
        type: 'paragraph',
        text: [
          'Bij huiswerkbegeleiding maakt je kind het huiswerk op een locatie, een aantal middagen per week, vaak in een groep. Begeleiders helpen met een planning, houden bij of het werk af is en overhoren. Het gaat over alle vakken tegelijk. Voor uitleg is er tijd, maar minder dan bij bijles, en de begeleider is niet altijd iemand die juist dat vak beheerst.',
        ],
      },
      { type: 'heading', text: 'De verschillen op een rij' },
      {
        type: 'table',
        columns: ['', 'Bijles', 'Huiswerkbegeleiding'],
        rows: [
          { header: 'Doel', cells: [['De stof van één vak begrijpen'], ['Huiswerk afkrijgen en leren plannen']] },
          { header: 'Vorm', cells: [['Meestal 1-op-1'], ['Meestal in een groep']] },
          { header: 'Waar', cells: [['Thuis of op een afgesproken plek'], ['Op de locatie van het instituut']] },
          { header: 'Hoe vaak', cells: [['Eén of een paar uur per week'], ['Meerdere middagen per week']] },
          { header: 'Past bij', cells: [['Een kind dat wel werkt, maar het niet snapt'], ['Een kind dat het snapt, maar niet aan het werk komt']] },
        ],
      },
      { type: 'heading', text: 'Hoe weet je wat je kind nodig heeft?' },
      {
        type: 'paragraph',
        text: ['Stel jezelf twee vragen.'],
      },
      {
        type: 'list',
        items: [
          [strong('Gaat het om één of twee vakken, of om alles?'), ' Onvoldoendes voor alleen wiskunde of scheikunde wijzen op begrip. Zakken alle vakken tegelijk, dan ligt het vaker aan plannen, concentratie of motivatie.'],
          [strong('Werkt je kind wel?'), ' Een kind dat uren leert en toch een onvoldoende haalt, mist uitleg. Een kind dat pas de avond van tevoren begint, mist structuur.'],
        ],
      },
      {
        type: 'paragraph',
        text: [
          'Meer hierover staat in ',
          link('Heeft mijn kind bijles nodig?', '/kennisbank/heeft-mijn-kind-bijles-nodig'),
          '.',
        ],
      },
      { type: 'heading', text: 'Kan het ook allebei?' },
      {
        type: 'paragraph',
        text: [
          'Ja. Een kind dat op huiswerkbegeleiding zit en bij één bètavak blijft vastlopen, kan daar bijles naast nemen. Andersom werkt een goede bijlesdocent ook aan de aanpak: hoe bereid je een toets voor, hoe lees je een opgave? Maar bijles vervangt geen dagelijkse structuur.',
        ],
      },
      { type: 'heading', text: 'Wat wij doen' },
      {
        type: 'paragraph',
        text: [
          'Bijles Bèta geeft bijles in wiskunde, natuurkunde en scheikunde. De docenten zijn universitaire bèta-studenten. Ze komen bij je thuis of spreken af op een openbare plek, zoals de bibliotheek, in ',
          link('Groningen', '/bijles-aan-huis-groningen'),
          ' en ',
          link('Utrecht', '/bijles-aan-huis-utrecht'),
          '. De eerste les is een gratis proefles. ',
          link('Bekijk de tarieven', '/tarieven'),
          ' of ',
          link('plan een proefles', '/aanmelden'),
          '.',
        ],
      },
    ],
  },
  {
    slug: 'wat-kost-bijles',
    title: 'Wat kost bijles per uur? Prijzen en waar je op let',
    tags: ['Voor ouders'],
    excerpt:
      `Bijles kost bij Bijles Bèta €${lowestRate} tot €${highestRate} per uur met een pakket en €${looseLesson.price} voor een losse les. Zo vergelijk je prijzen eerlijk, en dit zijn de kosten die je vooraf wilt weten.`,
    author: ORGANISATION_AUTHOR,
    publishedAt: '2026-12-16',
    readingMinutes: 0,
    wordCount: 0,
    coverImage: '/img/fiets.webp',
    coverAlt: 'Docent op de fiets onderweg naar de bijles aan huis',
    body: [
      {
        type: 'paragraph',
        text: [
          `Bij Bijles Bèta kost bijles wiskunde, natuurkunde of scheikunde €${lowestRate} tot €${highestRate} per uur met een pakket, en €${looseLesson.price} per uur voor een losse les. De proefles is gratis en er zijn geen inschrijf- of bemiddelingskosten. Wat bijles elders kost, hangt vooral af van wie de les geeft, of het 1-op-1 is en welke kosten er naast het uurtarief bij komen.`,
        ],
      },
      { type: 'heading', text: 'Onze prijzen per uur' },
      {
        type: 'table',
        columns: ['', 'Prijs per uur', 'Per periode van 4 lesweken'],
        rows: [
          { header: looseLesson.name, cells: [[`€${looseLesson.price}`], ['Factuur achteraf, één keer per maand']] },
          ...plansBySize.map((plan) => ({
            header: `Pakket ${plan.name}`,
            cells: [[`€${plan.price}`], [plan.periodTotal.replace(' per periode van 4 lesweken', '')]] as Run[][],
          })),
        ],
      },
      {
        type: 'paragraph',
        text: [
          'De prijzen gelden voor alle drie de vakken, in Groningen en in Utrecht. Hoe een pakket precies werkt, staat op ',
          link('Tarieven', '/tarieven'),
          ' en ',
          link('Zo werken pakketten', '/pakketten'),
          '.',
        ],
      },
      { type: 'heading', text: 'Wat is een normaal uurtarief voor bijles?' },
      {
        type: 'paragraph',
        text: [
          'Een normaal uurtarief voor bijles op de middelbare school ligt tussen ongeveer €20 en €45. Bij een zelfstandige docent zit je meestal aan de onderkant, bij een bijlesbureau in het midden of erboven.',
        ],
      },
      {
        type: 'paragraph',
        text: [
          `Dit vonden we op ${PRICES_READ} in openbare bronnen:`,
        ],
      },
      {
        type: 'list',
        items: [
          [strong('Zelfstandige docenten:'), ' het middelste tarief van de 990 docenten op De Bijlesgroep is €20 per uur. Om een docent te kunnen benaderen betaal je daar eenmalig vanaf €59. Bron: ', link('De Bijlesgroep, tarieven', 'https://debijlesgroep.nl/tarieven/'), '.'],
          [strong('Bureaus en instituten:'), ' volgens brancheorganisatie LVSI rekenen de meeste professionele aanbieders €27,50 tot €45 per uur. Dat cijfer komt uit een artikel van februari 2024. Bron: ', link('Radar', 'https://radar.avrotros.nl/artikel/op-zoek-naar-een-bijlesdocent-waar-kun-je-op-letten-60211'), '.'],
        ],
      },
      { type: 'heading', text: 'Wat kost bijles wiskunde per uur?' },
      {
        type: 'paragraph',
        text: [
          `Bijles wiskunde kost bij Bijles Bèta €${lowestRate} tot €${highestRate} per uur met een pakket, en €${looseLesson.price} per uur voor een losse les. Wiskunde A, wiskunde B en wiskunde in de onderbouw hebben bij ons hetzelfde tarief, op vmbo, havo en vwo.`,
        ],
      },
      {
        type: 'paragraph',
        text: [
          `Ter vergelijking, ook gelezen op ${PRICES_READ}: Bijles Aan Huis vraagt voor bijles wiskunde €24 tot €54 per uur, afhankelijk van de ervaring van de docent en het aantal lessen (`,
          link('bron', 'https://bijlesaanhuis.nl/bijles/wiskunde'),
          '). Op De Bijlesgroep is het middelste tarief voor wiskunde €20 per uur, zonder de eenmalige kosten (',
          link('bron', 'https://debijlesgroep.nl/tarieven/'),
          ').',
        ],
      },
      { type: 'heading', text: 'Wat kost bijles per maand?' },
      {
        type: 'paragraph',
        text: [
          `Dat hangt af van het aantal uren. Een pakket loopt per periode van vier lesweken. Met één uur per week kom je uit op het pakket ${smallestPlan.name}: ${smallestPlan.periodTotal.replace(' per periode van 4 lesweken', ' per periode')}. Vakantieweken tellen niet mee, en uren die je niet gebruikt blijven staan als tegoed zolang het pakket loopt.`,
        ],
      },
      { type: 'heading', text: 'Waar hangt de prijs van bijles van af?' },
      {
        type: 'list',
        items: [
          [strong('Wie de les geeft.'), ' Een scholier, een student of een bevoegd docent: dat zijn drie prijsklassen. Onze docenten zijn universitaire bèta-studenten.'],
          [strong('1-op-1 of in een groep.'), ' Groepsles is per uur goedkoper, maar de docent verdeelt de aandacht.'],
          [strong('Aan huis of op locatie.'), ' Komt de docent naar je toe, dan zit de reistijd in de prijs of komt er een reiskostenvergoeding bij.'],
          [strong('Los of in een pakket.'), ' Vaste uren per maand zijn meestal goedkoper per uur dan losse lessen.'],
        ],
      },
      { type: 'heading', text: 'Kosten die je vooraf wilt weten' },
      {
        type: 'paragraph',
        text: ['Het uurtarief is niet altijd het hele verhaal. Vraag bij elke aanbieder naar deze vijf dingen.'],
      },
      {
        type: 'list',
        ordered: true,
        items: [
          [strong('Inschrijf- of bemiddelingskosten.'), ' Een eenmalig bedrag bij de start. Wij rekenen die niet.'],
          [strong('Reiskosten.'), ' Bij ons alleen buiten de stad: dan is het vaak 5 euro per les, die rechtstreeks naar de docent gaat.'],
          [strong('Een minimum aantal uren.'), ` Bij ons is het kleinste pakket ${packageHours[0]} uur per periode. Losse lessen kunnen ook.`],
          [strong('De opzegtermijn.'), ' Bij ons kun je opzeggen tot een week voor het einde van je periode.'],
          [strong('Afzeggen.'), ' Een les afzeggen kan bij ons tot 24 uur van tevoren zonder kosten.'],
        ],
      },
      { type: 'heading', text: 'Is bijles aftrekbaar van de belasting?' },
      {
        type: 'paragraph',
        text: [
          'Nee. De Belastingdienst schrijft: “Vanaf 1 januari 2022 zijn studiekosten en andere scholingsuitgaven niet meer aftrekbaar.” Bijles voor je kind kun je dus niet opvoeren in je aangifte. Bron: ',
          link('Belastingdienst, studiekosten', 'https://www.belastingdienst.nl/wps/wcm/connect/nl/aftrek-en-kortingen/content/zijn-mijn-studiekosten-aftrekbaar'),
          '.',
        ],
      },
      { type: 'heading', text: 'Kun je een vergoeding krijgen?' },
      {
        type: 'paragraph',
        text: [
          'Soms. Met een laag inkomen zijn er regelingen van de gemeente en van Stichting Leergeld, maar wat er kan verschilt sterk per stad. In ',
          link('Vergoeding voor bijles in Groningen en Utrecht', '/kennisbank/vergoeding-bijles'),
          ' staat wat er nu is. In Utrecht kun je bij ons betalen met ',
          link('het tegoed van je U-pas', '/u-pas'),
          '.',
        ],
      },
      { type: 'heading', text: 'Eerst zien of het past' },
      {
        type: 'paragraph',
        text: [
          'De eerste les is bij ons een gratis proefles. Je kind maakt kennis met de docent, en pas daarna kies je of en hoeveel bijles je wilt. ',
          link('Plan een gratis proefles', '/aanmelden'),
          '.',
        ],
      },
    ],
  },
  {
    slug: 'vergoeding-bijles',
    title: 'Vergoeding voor bijles in Groningen en Utrecht',
    tags: ['Voor ouders'],
    excerpt:
      'Bijles wordt zelden volledig vergoed. In Utrecht kan het met U-pas-tegoed en soms via Leergeld. In Groningen is er met een Stadjerspas gratis huiswerkbegeleiding. Wat er is, per stad.',
    author: ORGANISATION_AUTHOR,
    publishedAt: '2026-12-16',
    readingMinutes: 0,
    wordCount: 0,
    coverImage: '/img/proefles.webp',
    coverAlt: 'Twee leerlingen werken samen aan tafel',
    body: [
      {
        type: 'paragraph',
        text: [
          'Een algemene vergoeding voor bijles bestaat niet, en van de belasting aftrekken kan ook niet. Met een laag inkomen is er per stad wel iets mogelijk. In Utrecht kun je bijles betalen met U-pas-tegoed, en vergoedt Leergeld Utrecht bijles soms. In Groningen geeft de Stadjerspas recht op gratis huiswerkbegeleiding; bijles zelf staat daar niet in de regelingen.',
        ],
      },
      {
        type: 'paragraph',
        text: [
          `Regelingen veranderen per jaar. Wat hieronder staat, hebben we op ${SOURCES_READ} nagelezen bij de bron die erbij is gelinkt. Kijk daar altijd zelf voordat je iets aanvraagt.`,
        ],
      },
      { type: 'heading', text: 'Utrecht' },
      { type: 'heading', level: 3, text: 'U-pas' },
      {
        type: 'paragraph',
        text: [
          'De U-pas is een gratis pas met tegoed voor inwoners met een laag inkomen. Hij geldt in de gemeenten Utrecht, De Bilt, Houten, IJsselstein en Stichtse Vecht. Heb je een uitkering van de gemeente, dan krijg je hem automatisch; anders mag je inkomen niet boven de grens van jouw gemeente liggen. Kinderen krijgen een eigen tegoed, dat je besteedt bij een aanbieder die bij de U-pas is aangesloten. Bron: ',
          link('u-pas.nl', 'https://www.u-pas.nl/'),
          ' en ',
          link('aanvragen of verlengen', 'https://www.u-pas.nl/aanvragen-of-verlengen'),
          '.',
        ],
      },
      {
        type: 'paragraph',
        text: [
          'Bij Bijles Bèta kun je het tegoed gebruiken voor bijles wiskunde, natuurkunde of scheikunde. De bijles is dan 1-op-1 op Utrecht Science Park, en de proefles kost geen tegoed. Hoe dat gaat, lees je op ',
          link('Bijles met je U-pas', '/u-pas'),
          '.',
        ],
      },
      { type: 'heading', level: 3, text: 'Leergeld Utrecht' },
      {
        type: 'paragraph',
        text: [
          'Leergeld Utrecht schrijft: “Als je kind huiswerkbegeleiding/ bijles nodig heeft, dan kunnen wij dat soms vergoeden.” Je vraagt het aan met een formulier en een bericht van de juf, meester of mentor; zonder dat bericht wordt de aanvraag niet goedgekeurd. De vergoeding loopt via een paar vaste aanbieders die Leergeld zelf noemt. Bijles Bèta is daar geen van. Bron: ',
          link('Leergeld Utrecht, aanvraag huiswerkbegeleiding', 'https://leergeldutrecht.nl/aanvraag-doen/aanvraag-huiswerkbegeleiding/'),
          '.',
        ],
      },
      { type: 'heading', text: 'Groningen' },
      { type: 'heading', level: 3, text: 'Stadjerspas' },
      {
        type: 'paragraph',
        text: [
          'De Stadjerspas is voor inwoners van de gemeente Groningen met een inkomen tot 120% van de bijstandsnorm. Kinderen onder de 18 op hetzelfde adres krijgen een eigen pas. Bron: ',
          link('stadjerspas.nl, veelgestelde vragen', 'https://www.stadjerspas.nl/veelgestelde-vragen/'),
          '.',
        ],
      },
      {
        type: 'paragraph',
        text: [
          'Bijles vonden we niet in het aanbod, huiswerkbegeleiding wel. De gemeente schrijft dat kinderen op het voortgezet onderwijs met een Stadjerspas in aanmerking kunnen komen voor gratis huiswerkbegeleiding, op een aantal locaties in de stad en met een maximum aantal plekken. Bron: ',
          link('gemeente Groningen, extra regelingen voor jeugd en opvoeding', 'https://gemeente.groningen.nl/extra-regelingen-voor-jeugd-en-opvoeding'),
          '. Of dat past, hangt af van wat je kind nodig heeft: zie ',
          link('Bijles of huiswerkbegeleiding?', '/kennisbank/bijles-of-huiswerkbegeleiding'),
          '.',
        ],
      },
      { type: 'heading', level: 3, text: 'Leergeld Groningen' },
      {
        type: 'paragraph',
        text: [
          'Stichting Leergeld Groningen noemt bijles niet bij wat je kunt aanvragen. Wel onder meer een laptop en een grafische rekenmachine voor de bovenbouw van het voortgezet onderwijs, voor gezinnen met een inkomen tot 120% van een bijstandsuitkering. Bron: ',
          link('Leergeld Groningen, wat kun je aanvragen', 'https://www.leergeldgroningen.nl/alles-over-aanvragen/wat/wat-kun-je-aanvragen'),
          '.',
        ],
      },
      { type: 'heading', text: 'Is bijles aftrekbaar?' },
      {
        type: 'paragraph',
        text: [
          'Nee. Sinds 1 januari 2022 zijn studiekosten en andere scholingsuitgaven niet meer aftrekbaar. Bron: ',
          link('Belastingdienst', 'https://www.belastingdienst.nl/wps/wcm/connect/nl/aftrek-en-kortingen/content/zijn-mijn-studiekosten-aftrekbaar'),
          '.',
        ],
      },
      { type: 'heading', text: 'Vraag het ook op school' },
      {
        type: 'paragraph',
        text: [
          'De mentor weet welke hulp de school zelf biedt, zoals steunlessen of een inloopuur, en kan meedenken over een aanvraag. Voor Leergeld Utrecht heb je het bericht van de mentor zelfs nodig.',
        ],
      },
      { type: 'heading', text: 'Geen regeling die past?' },
      {
        type: 'paragraph',
        text: [
          `Dan helpt het om klein te beginnen. De proefles is bij ons gratis, en het kleinste pakket is ${packageHours[0]} uur per periode van vier lesweken. Alle prijzen staan in `,
          link('Wat kost bijles per uur?', '/kennisbank/wat-kost-bijles'),
          '.',
        ],
      },
    ],
  },
  {
    slug: 'wiskunde-a-of-b',
    title: 'Wiskunde A of B kiezen: het verschil en wat past',
    tags: ['Voor ouders', 'Wiskunde'],
    excerpt:
      'Wiskunde A is toegepast, met statistiek en verbanden. Wiskunde B is abstracter, met algebra, differentiëren en goniometrie. Bij het profiel Natuur en Techniek is wiskunde B verplicht.',
    author: ORGANISATION_AUTHOR,
    publishedAt: '2026-12-16',
    readingMinutes: 0,
    wordCount: 0,
    coverImage: '/img/wiskunde.webp',
    coverAlt: 'Wiskunde uitwerken op papier',
    body: [
      {
        type: 'paragraph',
        text: [
          'Wiskunde A is toegepaste wiskunde: statistiek, verbanden en rekenen in situaties uit de praktijk. Wiskunde B is abstracter en technischer, met veel algebra, differentiëren en goniometrie. Voor het profiel Natuur en Techniek is wiskunde B verplicht. Bij de andere profielen is wiskunde A de standaard, en kan wiskunde B vaak ook als de school dat aanbiedt.',
        ],
      },
      { type: 'heading', text: 'Wat is het verschil tussen wiskunde A en B?' },
      {
        type: 'table',
        columns: ['', 'Wiskunde A', 'Wiskunde B'],
        rows: [
          { header: 'Soort wiskunde', cells: [['Toegepast, vanuit een situatie'], ['Abstract, vanuit de formule']] },
          { header: 'Onderwerpen', cells: [['Statistiek, verbanden, veranderingen; op het vwo ook kansrekening'], ['Functies, differentiëren, goniometrie, meetkunde; op het vwo ook integreren']] },
          { header: 'Opgaven', cells: [['Veel tekst: je haalt de wiskunde uit een verhaal'], ['Weinig tekst: je rekent exact en algebraïsch']] },
          { header: 'Rekenmachine', cells: [['Je gebruikt hem veel'], ['Antwoorden moeten vaak exact, zonder rekenmachine']] },
        ],
      },
      {
        type: 'paragraph',
        text: [
          'Is wiskunde B moeilijker? Veel leerlingen vinden van wel. Het tempo ligt hoger en het vak vraagt vlotte algebra. Maar een leerling die goed is met formules en moeite heeft met lange teksten, kan wiskunde A juist lastiger vinden.',
        ],
      },
      { type: 'heading', text: 'Welke wiskunde hoort bij welk profiel?' },
      {
        type: 'table',
        columns: ['', 'Havo', 'Vwo'],
        rows: [
          { header: 'Natuur en Techniek', cells: [['Wiskunde B'], ['Wiskunde B']] },
          { header: 'Natuur en Gezondheid', cells: [['Wiskunde A of B'], ['Wiskunde A of B']] },
          { header: 'Economie en Maatschappij', cells: [['Wiskunde A of B'], ['Wiskunde A of B']] },
          { header: 'Cultuur en Maatschappij', cells: [['Geen wiskunde verplicht'], ['Wiskunde C, A of B']] },
        ],
      },
      {
        type: 'paragraph',
        text: [
          'Waar “A of B” staat, beslist de school of wiskunde B in dat profiel wordt aangeboden. Wiskunde D is een extra keuzevak in het profiel Natuur en Techniek. Bron: Rijksoverheid, ',
          link('hoe zit de havo in elkaar', 'https://www.rijksoverheid.nl/onderwerpen/voortgezet-onderwijs/vraag-en-antwoord/hoe-zit-de-havo-in-elkaar'),
          ' en ',
          link('hoe zit het vwo in elkaar', 'https://www.rijksoverheid.nl/onderwerpen/voortgezet-onderwijs/vraag-en-antwoord/hoe-zit-het-vwo-in-elkaar'),
          '.',
        ],
      },
      { type: 'heading', text: 'Kijk naar de vervolgopleiding' },
      {
        type: 'paragraph',
        text: [
          'Opleidingen kunnen naast een profiel een bepaald vak eisen. Heeft je kind een studie op het oog, zeker een technische of exacte, kijk dan per opleiding na of wiskunde B een eis is. Dat kan op ',
          link('Studiekeuze123', 'https://www.studiekeuze123.nl/van-profiel-naar-studie'),
          '. Weet je kind het nog niet, dan sluit wiskunde B het minste uit: het is de enige wiskunde waarmee ook Natuur en Techniek kan.',
        ],
      },
      { type: 'heading', text: 'Wat past bij je kind?' },
      {
        type: 'list',
        items: [
          [strong('Wiskunde B past'), ' als je kind in klas 3 zonder veel moeite voldoendes haalt voor wiskunde, algebra niet vervelend vindt en richting techniek, natuurwetenschap of informatica denkt.'],
          [strong('Wiskunde A past'), ' als je kind wiskunde vooral als middel ziet, liever met een concrete situatie werkt en richting economie, gezondheid of gedrag denkt.'],
          [strong('Twijfel je?'), ' Vraag de wiskundedocent van klas 3. Die ziet hoe je kind met algebra omgaat, en dat is de beste voorspeller voor wiskunde B.'],
        ],
      },
      { type: 'heading', text: 'Overstappen van wiskunde B naar A' },
      {
        type: 'paragraph',
        text: [
          'Of en tot wanneer dat kan, bepaalt de school. Van B naar A gaat makkelijker dan andersom, omdat wiskunde B stof behandelt die bij A niet aan bod komt. Loopt je kind vast bij wiskunde B, wacht dan niet tot het rapport: overleg met de docent, en kijk of het om een paar hoofdstukken gaat of om het hele vak.',
        ],
      },
      {
        type: 'paragraph',
        text: [
          'Gaat het om een paar hoofdstukken, dan is dat met bijles vaak in te lopen. Onze docenten studeren zelf een bèta-studie en geven bijles wiskunde B in ',
          link('Groningen', '/bijles-wiskunde-b-groningen'),
          ' en ',
          link('Utrecht', '/bijles-wiskunde-b-utrecht'),
          ', en wiskunde A in ',
          link('Groningen', '/bijles-wiskunde-a-groningen'),
          '. De eerste les is een gratis proefles.',
        ],
      },
    ],
  },
]

/** Every word a reader sees in a run, for the word count. */
function runText(run: Run): string {
  if (typeof run === 'string') return run
  return 'text' in run ? run.text : ''
}

function blockText(block: Article['body'][number]): string {
  switch (block.type) {
    case 'heading':
      return block.text
    case 'paragraph':
      return block.text.map(runText).join('')
    case 'list':
      return block.items
        .map((item) => (Array.isArray(item) ? item : item.text).map(runText).join(''))
        .join(' ')
    case 'table':
      return [
        ...block.columns,
        ...block.rows.flatMap((row) => [row.header, ...row.cells.map((cell) => cell.map(runText).join(''))]),
      ].join(' ')
    default:
      return ''
  }
}

/**
 * The meta line's two figures are counted rather than typed, since the prices
 * in these bodies are interpolated and the copy will be edited. 200 words a
 * minute, rounded up, is what the three Studietips articles work out at.
 */
export const parentArticles: Article[] = drafts.map((article) => {
  const wordCount = article.body.map(blockText).join(' ').split(/\s+/).filter(Boolean).length
  return { ...article, wordCount, readingMinutes: Math.max(1, Math.ceil(wordCount / 200)) }
})

