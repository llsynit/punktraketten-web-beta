# Glob og minimatch: sikkerhetsoppdatering med kompatibilitetskontroll

Overstyringene gjelder glob 13.0.6 -> 14.0.2 og minimatch fra 9.x/10.x
under 11.0.1 -> 11.0.1. UUID-overstyringen fra forrige rettelse beholdes.
Glob 7 og minimatch 3 beholdes: de har eldre grensesnitt og omfattes ikke
av de to aktuelle sikkerhetsmeldingene. Ingen Angular-hovedversjon endres.

Dette krysser avhengighetenes oppgitte hovedversjonsgrenser og må verifiseres.
Verktøyet check-glob-compat.cjs prøver de berørte installerte kopiene med
CommonJS, filoppdagelse, jokertegn, undermapper, skjulte filer, norske filnavn,
ekskluderinger og avbrutt glob-kjøring. Det kjører også ekte ESLint og TSLint.
Eksisterende kodefunn godtas, mens analysefeil eller krasj stopper prøven.

--record FIL lagrer lint-resultatene før låsefilen endres.
--compare FIL krever at de samme filene gir de samme lint-resultatene etterpå.
GitHub kjører prøven uten disse argumentene og verifiserer de rettede versjonene.
Ren installasjon, full testpakke, bygg, CLI-generator med --dry-run og manuell
prøve av utviklingsserveren inngår også i vurderingen før innfletting.

Dette er avgrensede prosjekt-overstyringer, ikke en påstand om generell
kompatibilitet for alle brukere av pakkene. De bør fjernes når overordnede
pakker tilbyr passende rettede avhengigheter. Funn og testresultater vurderes
før rettelsen flettes. Appkode, innhold og tilgjengelighetsoppførsel endres ikke.

Kilder:
- https://github.com/advisories/GHSA-3g3m-2fjr-6pw4
- https://github.com/advisories/GHSA-g3hv-75wg-m249
