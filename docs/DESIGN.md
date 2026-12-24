# Ontwerp van bijlesbeta.nl

De korte versie, voor wie iets aan de site bouwt of laat bouwen. De waarden zelf staan in
`app/assets/css/main.css` (het `@theme`-blok); de redenen erachter in `CLAUDE.md` onder "Design work".
Spreken ze elkaar tegen, dan gelden die twee.

Punten met **Vraag aan Luuk** zijn afgeleid en nog niet bevestigd.

## Hoe het eruitziet

Warm en rustig: donkere inkt op gebroken wit, met één kleur amber die opvalt. Foto's van echte bijles.

## Kleur

- **Eén amber** (`brand-500`): knoppen, gekozen opties en het blok voor de proefles. De sterren hebben een
  eigen geel (`star`), dat nergens anders voor is.
- **Drie achtergronden**: `linen`, `parchment` (de pagina zelf) en `sand`. Daarnaast wit. Geen vierde.
- **Tekst is `ink-800`**, ook koppen. `ink-900` is voor donkere vlakken en lijnen.
- **Amber is een vlak, geen leestekst.** Alleen het korte regeltje boven een kop is amber; de kop eronder zegt
  dan hetzelfde in inkt.
- Gebruik altijd de naam van een kleur, nooit een losse kleurcode.

## Letters

- **Plus Jakarta Sans** voor koppen en knoppen, **Open Sans** voor tekst. Beide komen van de eigen server.
- De paginakop is 32 pixels, op de telefoon 26. Andere tekst krimpt bijna nergens mee.

## Vormen

- **Drie rondingen**: 4 pixels voor knoppen en velden, 8 voor kaarten, 12 voor grote blokken.
- **Twee schaduwen**: `shadow-panel` onder kaarten en formulieren, `shadow-float` onder wat over een ander vlak
  heen hangt. Knoppen hebben geen schaduw.
- **Kaarten bewegen niet** als je er met de muis overheen gaat.
- **De haak uit het logo** is het eigen beeldmerk: de vakfoto's op de homepage zijn in die vorm gesneden.

## Vaste onderdelen

Gebruik deze voordat je iets nieuws maakt:

| Onderdeel | Waarvoor |
| --- | --- |
| `btn-primary`, `btn-lg`, `BtnArrow` | De hoofdknop en de pijl erin |
| `TrialCta`, `LeadForm` | Het blok "gratis proefles" |
| `FaqSection`, `CheckList`, `ReviewCarousel` | Vragen, beloftes en reviews |
| `CtaNote` | Het geruststellende regeltje onder een knop |

## Elke nieuwe pagina

- Werkt op een telefoon van 360 pixels breed zonder zijwaarts te schuiven.
- Is te bedienen met het toetsenbord, en elk veld heeft een naam die een schermlezer voorleest.
- Zet teksten in `app/data/`, niet in de opmaak.
- Een nieuwe richting begint als schets in `design-explorations/`, met een paar varianten naast elkaar.

## Te bevestigen

1. **Vraag aan Luuk:** blijft het ontwerp de rustige lijn van de oude site volgen, of mogen nieuwe pagina's
   daar verder van af, zoals de homepage al doet?
2. **Vraag aan Luuk:** wordt de haak uit het logo de vaste vorm voor foto's op meer pagina's?
3. **Vraag aan Luuk:** mogen campagnepagina's een eigen stijl hebben, of gelden deze regels daar ook?
