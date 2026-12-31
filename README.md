# i.forholdtil.no

En liten språkspalte om «i forhold til», skrevet på bokmål.
Når siden åpnes, blandes de fem vanlige tegningene. En kort animasjon
viser trekningen. Bare tegningen som rullen stopper på, teller i runden.
Et trykk på SOS-tegningen viser neste vanlige tegning uten animasjon.
Når alle fem er vist, blandes de på nytt uten å gjenta den siste først.
Animasjonen sløyfes ved redusert bevegelse, datasparing eller treg lasting.

Språkprøven trekker ett spørsmål fra hver av fem grupper og blander
rekkefølgen. De fem
variantene i hver gruppe har felles svaralternativer og egen fasit.
«Prøv igjen» gir fem andre spørsmål enn i forrige runde.

Uten JavaScript vises den første tegningen og det første spørsmålet i
hver gruppe, med fasit.

## Bygg lokalt

Bruk Node.js 20 eller nyere. Installasjonen krever lesetilgang til det
private Git-repoet `EFN/static-site-builder`. Låsefilen angir samme revisjon
av byggeren som i IGF Norge.

```sh
npm ci --ignore-scripts
npm run verify
```

Åpne `html/index.html` direkte i en nettleser. `npm run verify` kjører
`npm run build`, `npm test` og `npm run check:links`. Lenkesjekken er lokal.

## Endre innhold

- `src/site-data.mjs` inneholder eksempler og spørsmål. Stjernen i hver
  eksempelsetning markerer hvor «i forhold til» skal byttes ut. Tom streng
  betyr at uttrykket fjernes.
- `src/render.mjs` lager HTML. `static/` inneholder stilark, nettleserkode,
  blyanten og [avisillustrasjonen](illustrasjon.md).
- `src/build.mjs` og `site.config.mjs` kobler siden til den delte byggeren.
  Den erstatter hele `html/` ved vellykket bygg.

## Byggemiljø

| Variabel | Bruk |
| --- | --- |
| `SITE_DEPLOYMENT_ENV` | Standard er `development` med sperre mot indeksering. Velg `production` eksplisitt for publisering. |
| `SITE_URL` | Standard er `https://i.forholdtil.no`. Brukes i metadata, nettstedskart og produksjonens robots.txt. |
| `SITE_BUILD_REF` | Revisjon i deployment.json. Lokalt bruker byggeren Git. Containerbygget bruker `local` hvis revisjonen mangler. |

## Container

`deployment/Dockerfile` kjører bygg og tester i Node. Apache serverer bare
innholdet fra `html/`. Compose bruker SSH-agenten og en kjent vertsnøkkel
for `[ssh.github.com]:443` ved installasjon. Bruk `SITE_SSH_KNOWN_HOSTS` for
å velge en annen fil enn `~/.ssh/known_hosts`.

Med disse forutsetningene på plass starter `docker compose up --build`
en lokal forhåndsvisning på `127.0.0.1:8080`. Porten kan endres med
`SITE_PORT`.

## Publisering

Når du pusher til `main` på GitHub, bygger serveren nettstedet og kjører
testene og lenkesjekken. Hvis en sjekk feiler, blir den forrige versjonen
liggende ute. Feltet `build_ref` i [deployment.json](https://i.forholdtil.no/deployment.json)
viser hvilken Git-revisjon som er publisert.
