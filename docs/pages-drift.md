# Publisering og tilbakeføring

Punktraketten bygges som en statisk Angular-app og publiseres på
[GitHub Pages](https://llsynit.github.io/punktraketten-web/).
Oppgavedata, lyd og Rive-ressurser følger med bygget. Den publiserte
appen trenger ingen .NET/Umbraco-tjeneste.

## Publiser fra main

1. Kontroller at den aktuelle PR-en er flettet til `main`.
2. Åpne [GitHub Actions](https://github.com/llsynit/punktraketten-web/actions),
   velg **Publish Punktraketten**, og kjør arbeidsflyten fra `main`.
3. Kontroller at både `build` og `deploy` er grønne, og at kjøringen
   viser forventet commit.
4. Åpne siden i et privat nettleservindu. Prøv startsekvensen,
   navigasjon til en oppgave og avspilling av oppgavelyd.

## Rull tilbake en publisert endring

1. Finn commiten som innførte feilen. Bruk commit-ID-en fra
   Pages-kjøringen til å se hvilke endringer som ble publisert.
2. Hvis feilen kom fra én squash-flettet PR, opprett en gren fra
   oppdatert `main` og kjør `git revert <commit-id>` med den PR-ens
   squash-commit. Åpne en PR for tilbakeføringen.
3. Når kontrollene består og tilbakeføringen er flettet, kjør
   **Publish Punktraketten** fra `main` på nytt.
4. Bekreft på den publiserte siden at feilen er borte, og gjenta
   prøven av startsekvens, navigasjon og lyd.

Hvis flere endringer må rulles tilbake, avklar hvilke commiter som skal
reverteres før du oppretter PR-en.
