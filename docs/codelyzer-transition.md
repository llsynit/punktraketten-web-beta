# Overgang fra Codelyzer

Angular-kontrollene flyttes til ESLint. TSLint beholdes midlertidig med samme
installerte versjon og alle øvrige prosjektregler, inkludert tslint:recommended.
VS Code-innstillingene for TSLint beholdes. Appkode og innholdsdata endres ikke.

Dette er en overgang, ikke en full avvikling av TSLint. ESLint og TSLint må
begge brukes for å dekke det samlede regelsettet. ESLint-støtte i VS Code krever
ESLint-utvidelsen; eksisterende TSLint-utvidelse må beholdes for de gamle reglene.

| Tidligere regel | Ny kontroll |
| --- | --- |
| component-class-suffix | @angular-eslint/component-class-suffix |
| contextual-lifecycle | @angular-eslint/contextual-lifecycle |
| directive-class-suffix | @angular-eslint/directive-class-suffix |
| no-conflicting-lifecycle | @angular-eslint/no-conflicting-lifecycle |
| no-host-metadata-property | legacy-angular/no-host-metadata-property (lokal regel) |
| no-input-rename | @angular-eslint/no-input-rename |
| no-inputs-metadata-property | @angular-eslint/no-inputs-metadata-property |
| no-output-native | @angular-eslint/no-output-native |
| no-output-on-prefix | @angular-eslint/no-output-on-prefix |
| no-output-rename | @angular-eslint/no-output-rename |
| no-outputs-metadata-property | @angular-eslint/no-outputs-metadata-property |
| template-banana-in-box | @angular-eslint/template/banana-in-box |
| template-no-negated-async | @angular-eslint/template/no-negated-async |
| use-lifecycle-interface | @angular-eslint/use-lifecycle-interface |
| use-pipe-transform-interface | @angular-eslint/use-pipe-transform-interface |
| directive-selector | @angular-eslint/directive-selector |
| component-selector | @angular-eslint/component-selector |

Direktiv- og komponentselektorer beholder de samme innstillingene.
Den lokale host-regelen kontrollerer direkte Angular-importer, importaliaser
og namespace-importer med objektliteral som metadata. Den følger ikke verdier
gjennom variabler eller funksjonskall; full semantisk likhet med Codelyzer er
ikke dokumentert. Seks parserbaserte prøver dekker de støttede formene.

prefer-inject og prefer-standalone er slått av fordi de foreslår egne
arkitekturmigrasjoner. Eksisterende kodefunn i øvrige regler skal vurderes
separat og blir ikke automatisk rettet.

## Kontroll av utdaterte API-er

TSLint-regelen deprecation krasjet med prosjektets TypeScript-versjon.
Denne regelen er derfor også flyttet til ESLint: @typescript-eslint/no-deprecated,
med samme nivå (advarsel). tsconfig.eslint.json gir typeinformasjon til kontrollen.
En separat prøve bekrefter at en merket API-bruk faktisk gir en advarsel.
Alle øvrige TSLint-regler og tslint:recommended beholdes, med TSLint 5.20.1
som direkte utviklingsavhengighet. Codelyzer er fjernet.

## Verifikasjon og gjenstående arbeid

Ren npm ci, seks prøver av den lokale Angular-regelen, prøven av deprecation,
59 Edge-tester og produksjonsbygget bestod på Windows-serveren 6. november 2026.
Ingen filer under src er endret i denne overgangen.
GitHub kjører også begge regelprøvene sammen med eksisterende tester og bygg.

Sikkerhetsrapporten etter endringen viste:
- Appavhengigheter: 0 kjente funn.
- Alle avhengigheter: 0 høye, 0 kritiske og 32 moderate funn.

De to høye funnene fra Codelyzers Angular 9-kopier er fjernet.
De nye ESLint-avhengighetene øker antallet pakker som berøres av minimatch-funnet
GHSA-g3hv-75wg-m249. Dette er fortsatt uavklart. Ingen tvungne oppgraderinger
eller overstyringer til en annen minimatch-hovedversjon er innført.

ESLint viste sist 119 feil og 4 advarsler i eksisterende kode. Disse er ikke
rettet, og denne PR-en innfører ikke et krav om at hele det gamle regelsettet
skal være uten kodefunn. Lint-kontrollene kan kjøres manuelt med npm run lint
og npm run lint:legacy. Godkjente tester og bygg er ikke en full sikkerhets-
eller tilgjengelighetsgodkjenning.
