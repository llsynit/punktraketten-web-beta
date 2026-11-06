# Avgrenset UUID-overstyring for SockJS

SockJS 0.3.24 laster require('uuid').v4 og bruker uuidv4() uten argumenter
for å opprette forbindelses-ID. Pakken ber om uuid ^8.3.2.
En npm-overstyring erstatter bare denne avhengigheten med uuid 11.1.1.
Andre pakker som bruker uuid endres ikke av denne overstyringen.

11.1.1 er en rettet versjon for GHSA-w5hq-g745-h8pq og støtter CommonJS.
Dette er utenfor SockJS sitt deklarerte hovedversjonsområde og må derfor
verifiseres særskilt. check-sockjs-uuid.cjs kontrollerer hvilken versjon
SockJS faktisk laster, UUID-formatet og en ekte SockJS XHR-forbindelse med
meldinger begge veier på en tilfeldig lokal port. GitHub kjører samme prøve.

Sikkerhetsmeldingen gjelder v3/v5/v6 med utdata-buffer. Den observerte SockJS-
koden bruker v4 uten buffer; denne undersøkelsen påviser derfor ikke at
sårbarheten kunne utnyttes gjennom SockJS. Overstyringen fjerner likevel den
rapporterte berørte pakken fra denne avhengighetskjeden.

Appkode, innholdsdata, tilgjengelighetsoppførsel og Angular-versjon endres ikke.
Full testpakke, bygg og manuell prøve av utviklingsserveren må også bestå før
rettelsen tas inn. Funn knyttet til glob og minimatch behandles separat.
