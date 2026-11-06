# Målrettet kildekodekontroll

Source security checks kjører Semgrep Community Edition 1.183.0 i GitHub Actions.
Ingen Code Security- eller Semgrep-konto aktiveres. Regler leses bare fra dette
repositoryet. Kjøringen bruker ikke Semgrep Registry eller semgrep ci.
Statistikk og versjonssjekk er slått av. Rapporten lagres som GitHub-artifact.
Pip laster ned verktøyet og avhengighetene; kildekoden sendes ikke til Semgrep.

Fem regler undersøker eval, Function-konstruktøren, document.write/writeln,
eksplisitt omgåelse av Angular-sanitization og direkte DOM-innsetting av HTML.
Treff er kontrollpunkter som krever vurdering av datakilden, ikke automatisk
bekreftede sårbarheter. Standard Angular-binding [innerHTML] regnes ikke i seg
selv som en feil av disse reglene.

Reglene prøves mot syntetiske eksempler utenfor src. Eksemplene kjøres aldri.
Ingen appkode endres eller rettes automatisk. Treff og analysefeil stopper jobben.

Dette er en begrenset tilleggskontroll. Den erstatter ikke CodeQL, full analyse
av dataflyt mellom filer, hemmelighetsskanning, npm audit, tilgjengelighetsprøver
eller manuell gjennomgang. De kjente moderate avhengighetsfunnene gjenstår.
