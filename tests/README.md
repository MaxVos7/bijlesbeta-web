# Tests voor de formulieren

```bash
npm run build
npm test
```

De eerste keer ook: `npx playwright install chromium`. De tests draaien tegen de laatste build, dus bouw
opnieuw na een wijziging. Eén formulier: `npm test -- tests/browser/contact.spec.ts`.
Bij elke pull request draait GitHub hetzelfde (`.github/workflows/controles.yml`).

## Wat er wordt getest

- **In de browser** (`browser/`), op telefoon en computer: aanmelden, het proeflesblok, contact en docent
  worden. Steeds de goede weg, foute invoer, en een portaal dat niet reageert.
- **Op de server** (`server/`): wat de vier formulierroutes doorgeven aan het portaal en aan kantoor, ook als
  het portaal zwijgt of weigert.

## Er gaat niets echt de deur uit

- In de browsertests beantwoordt de test elk verzoek naar `/api/` zelf. Een onverwacht verzoek laat de test
  mislukken, en verzoeken naar andere sites worden geblokkeerd.
- De servertests gebruiken een nagebootst portaal en een nagebootste mailserver op deze computer
  (`support/fake-portal.ts`, `support/fake-mailbox.ts`).
- De site start met lege sleutels, ook als er echte in je terminal staan (`support/site-env.ts`).

Niet getest: het echte portaal, of mail echt aankomt, de adreszoeker van PDOK, en Safari en Firefox.
