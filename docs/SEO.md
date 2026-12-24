# SEO en AEO: stand en plan

Onderzoek van 16 december 2026, gericht op ouders die bijles zoeken in
Groningen en Utrecht. Cijfers komen uit Search Console (via de koppeling in
PostHog, project "Bijles Beta", data t/m 13 december 2026) en uit PostHog
zelf. Alle vertoningen zijn de eigen Search Console-cijfers. De zoekvolumes
kwamen er op 24 december 2026 bij, uit AnswerThePublic: zie "Gemeten
zoekvolumes".

**Hermeten: rond 13 januari 2027** (vier weken na dit onderzoek), en opnieuw
vier weken nadat deze wijzigingen live staan.

## Gemeten zoekvolumes

Bron: AnswerThePublic, Nederland, december 2026; hier vastgelegd op 24
december 2026. Zoekopdrachten per maand. Varianten van dezelfde vraag
overlappen, dus tel ze niet op. Hoe moeilijk een term te winnen is, is niet
gemeten.

| Thema | Zoekterm (volume) | Pagina die erop mikt |
| --- | --- | --- |
| Vak zonder stad | bijles wiskunde (1000), natuurkunde (390), scheikunde (260) | geen eigen pagina, zie hieronder; de homepage en de vakpagina's per stad |
| Wiskunde A en B | wiskunde b (170), wiskunde a (110) | `/bijles-wiskunde-b-groningen/`, `/bijles-wiskunde-a-groningen/`, `/bijles-wiskunde-b-utrecht/` |
| Vak + leerjaar | scheikunde havo 5 (50), vwo 5 (50), havo 4 (40), vwo 6 (30); natuurkunde vwo 5 (40), vwo 6 (40) | het blok per leerjaar op de vakpagina's |
| Bijles + stad | bijles utrecht (170), bijles groningen (90) | `/bijles-aan-huis-utrecht/`, `/` |
| Vak + stad | wiskunde bijles utrecht (70), bijles groningen wiskunde (40), natuurkunde of scheikunde + stad (10 per stuk) | de vakpagina's per stad |
| Aan huis | bijles wiskunde aan huis (140) | `/bijles-aan-huis-groningen/`, `/bijles-aan-huis-utrecht/` en de vakpagina's |
| Kosten | bijles wiskunde kosten (40), tarief (30), wat kost (20) | `/kennisbank/wat-kost-bijles/`, `/tarieven/` |
| Bijles geven | bijles geven in utrecht (110), bijles geven groningen (90) | `/bijles-geven-utrecht/`, `/docent-worden/` |
| Examentraining | examentraining wiskunde (170), vwo wiskunde b (110), wiskunde a havo (70) | niets nieuws: besluit van 24 december 2026 |

**Waarom er geen landelijke vakpagina's komen.** `/bijles-wiskunde/` zonder
stad mikt op het grootste getal in de tabel, maar er wordt alleen in Groningen
en Utrecht lesgegeven. De meeste bezoekers zou je dus moeten teleurstellen, en
de pagina zou concurreren met de homepage en de vakpagina's per stad, die de
posities nu dragen.

## Besluiten van 24 december 2026

- **Leslocatie.** In Utrecht en in Groningen kan de bijles thuis of op een
  openbare plek, zoals de bibliotheek. De landingspagina's zeggen allebei.
  "Aan huis" blijft staan, ook in titels en koppen, want daar wordt op gezocht.
  Noem geen specifieke bibliotheken of adressen. Bijles met een U-pas is op
  Utrecht Science Park.
- **Geen examentraining.** Daar gebeurt nu niets mee. `/examentraining/` blijft
  zoals hij is en nieuwe tekst belooft het niet.

## Diagnose

### Bereikbaar

- `robots.txt` open, sitemap 83 URL's, tekst staat zonder JavaScript in de
  HTML. `check-site.py` gaf 0 meldingen.
- `www` en `http` gaan in één 301 naar `https://bijlesbeta.nl`.
- De zoekrobots van OpenAI, Bing, Perplexity en Anthropic krijgen 200.
- Vier verdwenen docentprofielen gaven 404 en kregen nog vertoningen en
  klikken (één ervan 28 vertoningen en 4 klikken in 90 dagen).
- In Search Console staan nog ongeveer twintig oude sitemaps van de
  WordPress-site, met fouten. Alleen `https://bijlesbeta.nl/sitemap.xml` hoort
  er te staan.
- `/llms.txt` bestaat niet en is niet nodig: Google zegt het te negeren.

### Eigen cijfers

Klikken en vertoningen per maand (Google, web):

| Maand | Klikken | Vertoningen |
| --- | --- | --- |
| juni 2026 | 131 | 15.262 |
| juli 2026 | 73 | 11.749 |
| augustus 2026 | 119 | 12.039 |
| september 2026 | 149 | 14.106 |
| oktober 2026 | 176 | 14.679 |
| november 2026 | 186 | 15.883 |

Van de klikken in de laatste 90 dagen kwamen er 91 van de eigen naam.

Pagina's, laatste 90 dagen:

| Pagina | Klikken | Vertoningen | Gem. positie |
| --- | --- | --- | --- |
| `/` | 229 | 17.625 | 21,0 |
| `/bijles-aan-huis-utrecht/` | 35 | 1.521 | 14,8 |
| `/over-ons/` | 27 | 974 | 6,7 |
| `/kennisbank/kruistabel/` | 18 | 4.419 | 8,2 |
| `/tarieven/` | 13 | 1.161 | 54,3 |
| `/bijles-wiskunde-groningen/` | 11 | 3.788 | 45,8 |
| `/bijles-aan-huis-groningen/` | 8 | 4.805 | 20,5 |
| `/examentraining/` | 4 | 1.270 | 26,7 |
| `/bijles-scheikunde-groningen/` | 2 | 607 | 59,9 |
| `/bijles-natuurkunde-groningen/` | 1 | 1.150 | 30,1 |
| `/bijles-wiskunde-b-groningen/` | 0 | 13 | - |

Wat daaruit volgt:

- **De homepage draagt Groningen.** Zij staat rond positie 3 tot 5 op "bijles
  groningen" en rond 3 op "bijles wiskunde groningen". De eigen
  wiskundepagina staat voor die laatste term op 13.
- **De ene Utrecht-pagina levert van alle landingspagina's het meeste op**:
  35 klikken en 2 aanmeldingen, met positie 9 tot 18 op "bijles (wiskunde)
  utrecht". Haar intro was placeholdertekst.
- **Kostenvragen** ("tarief bijles", "bijles prijs per uur", "kosten bijles
  wiskunde") komen op `/tarieven/` uit op positie 45 tot 67.
- **Oudervragen** (kiezen, vergoeding, wel of geen bijles) hadden geen pagina.

Uit organisch zoeken kwamen in 90 dagen 11 aanmeldingen: 8 via de homepage, 2
via de Utrecht-pagina en 1 via natuurkunde Groningen. Uit AI-assistenten
kwamen 14 bezoeken.

De advertenties landen op `/actie-groningen/`, `/openingsactie-utrecht/` en
`/bijles-in-utrecht/`. Die pagina's zijn `noindex` en vallen buiten dit plan.

**De knik van 19–20 november.** De gemiddelde positie op "bijles groningen"
zakt in Search Console van ongeveer 3 naar ongeveer 47, terwijl de vertoningen
verdrievoudigen. De homepage zelf staat onveranderd (4,8 naar 4,5) en de
klikken per week zijn stabiel. Wat erbij kwam, zijn vertoningen van diepe
pagina's op positie 40 tot 90, vermoedelijk geautomatiseerde zoekopdrachten.
Dat is niet te bewijzen; het is wel de reden om bij het hermeten naar de
positie per pagina te kijken en niet naar het gemiddelde per zoekterm.

### Begrijpelijk

- De bedrijfsgegevens voor zoekmachines noemden alleen Groningen als
  werkgebied.
- Utrecht werd op geen enkele pagina buiten de eigen pagina's genoemd of
  gelinkt.
- `/bijles-aan-huis/` en `/bijles-aan-huis-groningen/` hebben dezelfde tekst;
  de eerste heeft geen beschrijving.

### Vermeldingen buiten de site

Bijna geen. Trustpilot-profiel zonder reviews, Telefoonboek onder een andere
naam en een ander adres (Hofstraat 24-a), vier schrijfwijzen van de naam,
Utrecht nergens genoemd. Het Google Bedrijfsprofiel was van buitenaf niet te
controleren. Op u-pas.nl is Bijles Bèta niet gevonden tussen de aanbieders
(het zoekfilter daar werkte niet goed, dus niet uitgesloten).

## Wat er nodig is

| # | Actie | Laag | Bewijs | Wie | Stand |
| --- | --- | --- | --- | --- | --- |
| 1 | Verdwenen docentprofielen 301 naar Onze docenten | Bereikbaar | 404 met klikken | gebouwd | klaar |
| 2 | Utrecht-pagina's per vak | Inhoud | Utrecht-pagina op 9–18 met één pagina | gebouwd | klaar |
| 3 | Utrecht-pagina: echte intro, links naar vakken en U-pas, eigen vragen | Inhoud | placeholdertekst | gebouwd | klaar |
| 4 | Utrecht in bedrijfsgegevens, footer en homepage | Begrijpelijk | nergens genoemd | gebouwd | klaar |
| 5 | Plat antwoord op "wat kost bijles" op Tarieven | Inhoud | positie 45–67 | gebouwd | klaar |
| 6 | Rubriek "Voor ouders" met vijf artikelen | Inhoud | geen pagina voor deze vragen | gebouwd | nalezen door eigenaar |
| 7 | AI-cijfers uit Search Console in PostHog | Eigen cijfers | niet gemeten | gedaan | eerste sync afwachten |
| 8 | Oude sitemaps verwijderen in Search Console | Bereikbaar | ±20 oude sitemaps met fouten | eigenaar (login) | open |
| 9 | Google Bedrijfsprofiel: Utrecht als servicegebied, reviews vragen | Vermeldingen | Utrecht nergens extern | eigenaar (login) | open |
| 10 | Bing Webmaster Tools en Bing Places | Vermeldingen | Copilot en ChatGPT zoeken via Bing | eigenaar (login) | open |
| 11 | Vermelding op u-pas.nl controleren | Vermeldingen | `/u-pas/` belooft betalen met tegoed | eigenaar | open |
| 12 | Telefoonboek en Trustpilot op orde | Vermeldingen | andere naam, ander adres, 0 reviews | eigenaar | open |
| 13 | `/bijles-aan-huis/` samenvoegen met `/bijles-aan-huis-groningen/` | Begrijpelijk | identieke tekst | beslissing | open |
| 14 | Groningse vakpagina's eigen inhoud geven | Inhoud | wiskundepagina op 13, homepage op 3 | gebouwd | klaar |
| 15 | Pagina voor studenten die bijles willen geven in Utrecht | Inhoud | 110 per maand, geen pagina | gebouwd | klaar |
| 16 | Prijsvragen onder eigen kopjes in het prijsartikel | Inhoud | kosten, tarief en wat kost: 20 tot 40 per maand | gebouwd | klaar |

## Zoekthema's

| Thema | Voorbeelden | Wie staat er | Pagina | Stand |
| --- | --- | --- | --- | --- |
| Bijles + stad | bijles groningen, bijles utrecht | ketens met stadspagina's | `/`, `/bijles-aan-huis-utrecht/` | Groningen staat, Utrecht aangevuld |
| Vak + Utrecht | bijles wiskunde b utrecht | sjabloonpagina's, marktplaatsen | vier nieuwe pagina's | nieuw |
| Vak + Groningen | bijles natuurkunde groningen | ketens | bestaande vakpagina's, nu met een blok per leerjaar | aangevuld |
| Vak + klas | bijles wiskunde b vwo 5 | ketens | blok per leerjaar op alle vakpagina's, Groningen en Utrecht | nieuw |
| Kosten | wat kost bijles per uur | ketens, blogs | `/tarieven/`, `/kennisbank/wat-kost-bijles/` | nieuw |
| Vergoeding | bijles vergoeding, stichting leergeld bijles | landelijke uitleg | `/kennisbank/vergoeding-bijles/`, `/u-pas/` | nieuw |
| Kiezen | wiskunde a of b, bijles of huiswerkbegeleiding, helpt bijles | ketens | drie artikelen in Voor ouders | nieuw |
| Bijles geven | bijles geven in utrecht | platforms en bureaus | `/bijles-geven-utrecht/`, `/docent-worden/` | nieuw |
| Examen | examentraining groningen | landelijke trainers | `/examentraining/` | niets doen (besluit 24 december) |
| Dorpen en wijken | bijles zeist, bijles haren | ketensjablonen | geen | niet doen |
| Huiswerkbegeleiding | huiswerkbegeleiding groningen | instituten met vestigingen | alleen het uitlegartikel | niet doen |

## Wat er gebouwd is (branch `claude/seo-aeo-ouders`)

Nieuwe pagina's:

- `/bijles-wiskunde-utrecht/`, `/bijles-wiskunde-b-utrecht/`,
  `/bijles-natuurkunde-utrecht/`, `/bijles-scheikunde-utrecht/`. Elk met eigen
  tekst, een lijst per leerjaar, links naar de kennisbank en eigen vragen
  (waar, wat kost het, U-pas, wie geeft les).
- `/kennisbank/category/voor-ouders/` met vijf artikelen:
  `wat-kost-bijles`, `vergoeding-bijles`, `wiskunde-a-of-b`,
  `heeft-mijn-kind-bijles-nodig`, `bijles-of-huiswerkbegeleiding`. Elk opent
  met een alinea die de vraag beantwoordt en los te lezen is.

- `/bijles-geven-utrecht/`: voor bètastudenten in Utrecht, met eigen tekst en
  het aanmeldformulier van `/docent-worden/`. De twee pagina's linken naar
  elkaar.

Groningse vakpagina's (wiskunde, wiskunde A, wiskunde B, natuurkunde,
scheikunde): een blok per leerjaar en een alinea met links naar de kennisbank.
Titels, koppen en beschrijvingen zijn gelijk gebleven.

Korte aanvullingen op bestaande pagina's:

- `/bijles-aan-huis-utrecht/`: de placeholder-intro vervangen, een alinea met
  links naar de vakpagina's en de U-pas, en de Utrecht-vragen in plaats van de
  algemene.
- Alle landingspagina's: de les kan thuis of op een openbare plek.
- `/kennisbank/wat-kost-bijles/`: eigen kopjes voor het normale uurtarief en
  voor de kosten van bijles wiskunde.
- `/tarieven/`: onder de prijsladder één alinea die de prijzen als zin zegt.
- Homepage: één regel onder de vakken die naar Utrecht wijst.
- Footer: "Bijles in Utrecht" in de kolom Vakken.
- Bedrijfsgegevens (JSON-LD): Utrecht als tweede werkgebied.
- `/examentraining/`: typefout in de beschrijving ("nodigt").

Techniek:

- Een docentprofiel dat ooit bestond en nu verborgen is, geeft een 301 naar
  `/over-ons/onze-docenten/`. Een adres dat nooit bestond blijft 404.
- Prijzen in de nieuwe teksten worden uit `pricingPlans` en `looseLesson`
  gelezen, niet overgetypt.

Niet aangeraakt: titels van bestaande pagina's, de advertentiepagina's en het
hoofdmenu.

## Bronnen voor feiten over anderen

Gelezen op 16 december 2026. Herlees ze voordat je een artikel aanpast.

| Feit | Bron |
| --- | --- |
| Studiekosten niet aftrekbaar sinds 1 januari 2022 | belastingdienst.nl, "Zijn mijn studiekosten aftrekbaar" |
| U-pas: gemeenten, wie hem krijgt, tegoed besteden | u-pas.nl |
| Leergeld Utrecht vergoedt bijles "soms", via vaste aanbieders, met bericht van mentor | leergeldutrecht.nl/aanvraag-doen/aanvraag-huiswerkbegeleiding/ |
| Stadjerspas: inkomen tot 120% bijstandsnorm | stadjerspas.nl/veelgestelde-vragen/ |
| Gratis huiswerkbegeleiding VO met Stadjerspas | gemeente.groningen.nl/extra-regelingen-voor-jeugd-en-opvoeding |
| Leergeld Groningen: laptop en grafische rekenmachine, geen bijles | leergeldgroningen.nl |
| Wiskunde per profiel | rijksoverheid.nl, "Hoe zit de havo / het vwo in elkaar" |

Bedragen (U-pas-tegoed, inkomensgrenzen) staan bewust niet in de artikelen:
ze veranderen per jaar en de bron is daar zelf niet eenduidig over.

### Prijzen van anderen

Gelezen op 24 december 2026, voor `/kennisbank/wat-kost-bijles/`.

| Feit | Bron |
| --- | --- |
| Middelste tarief €20 per uur over 990 docenten, ook voor wiskunde; eenmalig vanaf €59 | [De Bijlesgroep, tarieven](https://debijlesgroep.nl/tarieven/) |
| LVSI: de meeste professionele aanbieders €27,50 tot €45 per uur (artikel van 16 februari 2024) | [Radar](https://radar.avrotros.nl/artikel/op-zoek-naar-een-bijlesdocent-waar-kun-je-op-letten-60211) |
| Bijles wiskunde €24 tot €54 per uur, naar ervaring van de docent en aantal lessen | [Bijles Aan Huis](https://bijlesaanhuis.nl/bijles/wiskunde) |

### Leerstof per leerjaar

Gelezen op 24 december 2026, voor de blokken op de Groningse vakpagina's. Het
examenprogramma zegt wat er geëxamineerd wordt, niet in welk jaar. De verdeling
over de jaren komt uit programma's van toetsing (PTA's) van scholen; scholen
verschillen daarin, en dat staat onder elk blok.

| Wat | Bron |
| --- | --- |
| Wiskunde A | Examenprogramma [havo](https://www.examenblad.nl/2027/havo/documenten/examenprogramma-wiskunde-a-havo) en [vwo](https://www.examenblad.nl/2027/vwo/documenten/examenprogramma-wiskunde-a-vwo-2018) |
| Wiskunde B | Examenprogramma [havo](https://www.examenblad.nl/2027/havo/documenten/examenprogramma-wiskunde-b-havo) en [vwo](https://www.examenblad.nl/2027/vwo/documenten/examenprogramma-wiskunde-b-vwo-2018) |
| Natuurkunde | Examenprogramma [havo](https://www.examenblad.nl/2027/havo/documenten/examenprogramma-natuurkunde-havo) en [vwo](https://www.examenblad.nl/2027/vwo/documenten/examenprogramma-natuurkunde-vwo) |
| Scheikunde | Examenprogramma [havo](https://www.examenblad.nl/2027/havo/documenten/examenprogramma-scheikunde-havo) en [vwo](https://www.examenblad.nl/2027/vwo/documenten/examenprogramma-scheikunde-vwo) |
| Wiskunde klas 1 tot en met 3 | SLO, [tussendoelen wiskunde havo en vwo](https://slo.nl/publish/pages/3022/overzicht-tussendoelen-wiskunde-havo-en-vwo.pdf) |
| Natuurkunde en scheikunde klas 3 | SLO, [kennisbasis natuurwetenschappen onderbouw](https://webspace.science.uu.nl/~moold101/plg/kennisbasis-natuurwetenschappen-en-technologie-voor-de-onderbouw-vo.pdf) |
| Verdeling havo 4 en 5 | PTA's van [2College](https://www.2college.nl/content/uploads/sites/8/PTA-havo-cohort-25-27.pdf), [Het Bouwens](https://www.hetbouwens.nl/media/shwjawfk/cohort-havo-2025-2027.pdf) en [Canisius College](https://canisiuscollege.nl/wp-content/uploads/2025/10/pta-5-havo-schooljaar-2025-2026.pdf) |
| Verdeling vwo 4 tot en met 6 | PTA's van het Berlage Lyceum, [cohort 2021-2024](https://berlage.espritscholen.nl/fileadmin/berlage-lyceum/PTA/VWO/2024-25/Totaaloverzicht_PTA_VWO_21-24.pdf) en [cohort 2023-2026](https://berlage.espritscholen.nl/fileadmin/berlage-lyceum/PTA/VWO/Totaaloverzicht_PTO_en_PTA_4_VWO_cohort_23-26.pdf) |

## Niet doen, en waarom

- **Landelijke vakpagina's** zoals `/bijles-wiskunde/`. Zie "Gemeten
  zoekvolumes".
- **Een pagina per dorp of wijk.** Pagina's die alleen in plaatsnaam
  verschillen vallen onder Googles spambeleid voor doorway-pagina's.
- **`llms.txt`.** Google negeert het en geen assistent zegt het te gebruiken.
- **Sterren in Google via eigen reviews.** Reviews die een bedrijf zelf
  beheert komen daar niet voor in aanmerking.
- **De homepagetitel aanpassen voor Utrecht.** Die draagt de Groningse
  posities.
- **Achter "huiswerkbegeleiding" of "examentraining utrecht" aan.** Daar staan
  instituten met vestigingen; een bijlesbureau wint dat niet met een pagina.
- **Een tweede Google Bedrijfsprofiel voor Utrecht** zolang daar geen bemande
  vestiging is. Google staat voor een bedrijf zonder vestiging één profiel
  toe, met servicegebieden.

## Beslissingen voor de eigenaar

1. **De vijf ouderartikelen nalezen.** Ze staan onder de naam "Bijles Bèta".
   Onder de naam van een docent of de oprichter wegen ze zwaarder, maar alleen
   als die persoon ze gelezen heeft.
2. **U-pas.** De site zegt dat je met U-pas-tegoed kunt betalen; op u-pas.nl
   was de vermelding niet te vinden. Klopt het nog?
3. **Utrecht-feiten.** De nieuwe pagina's zeggen alleen wat al elders op de
   site stond, plus het besluit over de leslocatie: thuis of op een openbare
   plek, universitaire bèta-studenten, met U-pas op Utrecht
   Science Park. Omliggende plaatsen (De Bilt, Zeist, Houten, Nieuwegein)
   staan er niet in, omdat nergens vastligt of jullie daar komen.
4. **`/bijles-aan-huis/` samenvoegen** met de Groningse versie (punt 13).
5. **`/bijles-geven-utrecht/` nalezen.** De pagina noemt geen bedragen en zegt
   dat een student naar de vergoeding kan vragen bij de kennismaking.

## Wat niet te meten was

- Hoe moeilijk een zoekterm te winnen is: AnswerThePublic gaf alleen volumes.
- De volgorde van concurrenten in Google.nl: de gebruikte zoektool geeft geen
  Nederlandse lokale resultaten.
- Het Google Bedrijfsprofiel en Bing Webmaster Tools (alleen met login).
- Vertoningen in AI-antwoorden: de AI-tabellen uit Search Console zijn op 16
  december 2026 aangezet en moeten nog voor het eerst gesynchroniseerd worden.
  Ze heten `googlesearchconsole.search_analytics_by_date_generative_ai`, met
  varianten per pagina, land en apparaat. Google geeft daarbij geen
  zoekvragen en geen positie.

## Nulmeting AI-antwoorden

Nog niet gedaan: dat kan alleen met de hand. Stel elke vraag drie keer in
ChatGPT (met zoeken aan) en in de AI-modus van Google, en noteer of Bijles
Bèta genoemd wordt en welke bronnen erbij staan.

1. Welke bijles wiskunde in Groningen raad je aan voor een havo 4-leerling?
2. Waar vind ik bijles wiskunde B in Utrecht aan huis?
3. Wat kost bijles wiskunde per uur?
4. Kan ik bijles betalen met mijn U-pas?
5. Wordt bijles vergoed in Groningen?
6. Mijn kind staat een 4 voor natuurkunde, wat nu?
7. Moet mijn kind wiskunde A of B kiezen?
8. Wat is het verschil tussen bijles en huiswerkbegeleiding?
9. Wie geeft bijles scheikunde in Utrecht?
10. Wat is een goed bijlesbureau voor bètavakken in Groningen?
