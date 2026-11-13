# Punktraketten

Punktraketten er en norsk nettapp for punktskriftopplæring, videreutviklet fra Specialpedagogiska skolmyndighetens (SPSM) svenske Punktraketen. Elevene velger galakse, planet og oppdrag, og øver på å lese, markere og skrive punktskrift. Figuren Exxi gir innleste instruksjoner og tilbakemeldinger.

[Åpne Punktraketten](https://llsynit.github.io/punktraketten-web/) · [SPSMs original](https://punktraketen.spsm.se) · [Meld en feil eller foreslå en endring](https://github.com/llsynit/punktraketten-web/issues)

## Kjør lokalt

Bruk Git og Node.js 24 med npm. GitHub Actions bruker også Node.js 24. Du trenger Chrome hvis du vil kjøre nettlesertestene.

```sh
git clone https://github.com/llsynit/punktraketten-web.git
cd punktraketten-web
npm ci
npm start -- --host 127.0.0.1 --port 4301
```

Åpne [appen lokalt](http://127.0.0.1:4301/). Klon repoet for å få med lydfilene hvis du har fått et kildearkiv der lydmappen er utelatt. Appen kjører lokalt uten en separat .NET/Umbraco-tjeneste.

## Oppgaver og lyd

- `src/assets/data/punktraketten-dev.json` er det aktive oppgavesettet i denne versjonen. Rombasen viser ABC-galaksen, med de fire oppdragene «lytt og skriv» på Bokstavplaneten 1–4 utelatt. Både oppgavevisningen og Teststasjonens innholdstjeneste leser denne filen.
- `src/assets/data/punktraketten.json` inneholder det bredere oppgavesettet med Teststasjonen, ABC-galaksen, Matematikkgalaksen og Musikkgalaksen.
- `src/assets/audio/exxi/` inneholder Exxis opptak. Når et opptak legges til eller får nytt navn, må den aktuelle lydreferansen bruke samme filnavn, inkludert store og små bokstaver. Prøv avspillingen i oppgaven før publisering.
- `src/assets/i18n/nb.json` inneholder bokmålstekster for deler av grensesnittet. Oppgavetekster ligger i oppgavedataene.

## Test og bygg

Kjør fra repoets rot etter `npm ci`:

```sh
npm test -- digitala-ovningsbocker --watch=false --browsers=ChromeHeadless
npm run build -- --configuration production
```

For et lokalt bygg med samme basissti som GitHub Pages:

```sh
npm run build -- --configuration production --base-href /punktraketten-web/
```

Det statiske bygget ligger i `dist/digitala-ovningsbocker/browser/`. Pages-bygget bruker `#/…` i oppgavelenkene slik at de kan åpnes direkte på den statiske verten. Pull requests til `main` kjøres gjennom nettlesertester, produksjonsbygg, avhengighetskontroll og Semgrep-regler.

## Publiser

Når endringen er flettet til `main`, start **Publish Punktraketten** fra [GitHub Actions](https://github.com/llsynit/punktraketten-web/actions/workflows/pages.yml) eller med GitHub CLI:

```sh
gh workflow run pages.yml --repo llsynit/punktraketten-web --ref main
```

Sjekk at både bygg og publisering er grønne. Prøv startsiden, en direkte oppgavelenke og en lydinstruksjon på det publiserte nettstedet. [Rutine for publisering og tilbakeføring](docs/pages-drift.md)

## Hva er endret fra SPSMs original?

| Område | Endring i Punktraketten Web |
| --- | --- |
| Innhold og drift | Originalens frontend henter oppgaver via et API til .NET/Umbraco. Webversjonen leser lokale JSON-filer og publiseres som en statisk Angular-app på GitHub Pages. |
| Norsk tilpasning | Appen har bokmål som dokumentspråk, norske oppgavetekster og innlesinger i deler av oppgavesettet, og norske punktskriftfonter. |
| Start og navigasjon | Startknappen åpner Rombasen, der Exxi spiller introduksjonen. Rakettavgangen starter ved galaksevalg. Tilbakeknappen fra en oppgave hopper over oppdragsruten som ellers åpner en oppgave automatisk. |
| Oppgaveflyt | Svarfelt tømmes og får fokus ved oppgavebytte og nytt forsøk. **Gjør oppdraget igjen** starter oppgavesekvensen fra første oppgave. Full punktcelle vises som ⠿. |
| Lydstyring og format | Instruksjonsknappen kan stoppe avspillingen, og Esc stopper Exxi-introduksjonen. WAV-opptak er migrert til MP3. Exxi-opptak er normalisert og stereoopptak er gjort om til mono. |
| Ressurser og avhengigheter | Rive og WASM-filen følger med bygget. Font Awesome Pro er erstattet med gratispakker, og fremoverpilen er en SVG. SPSMs Matomo-innlasting er deaktivert i kildekoden. |
| Utvikling | Angular er oppdatert til 20.3.35. ESLint er innført og de gamle TSLint-reglene er fortsatt tilgjengelige. GitHub Actions kjører bygg, tester og sikkerhetskontroller. |

Sammenligningen bygger på SPSMs originale kildekode og webversjonens kildekode. Oppgaveutvalget kan endres i senere publiseringer.
