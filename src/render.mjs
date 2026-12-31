import { renderMetadata } from "static-site-builder/metadata";
import { comics, examples, questionGroups, sosComic } from "./site-data.mjs";

const arrow = `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>`;
const cross = `<svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" fill="currentColor"><path d="M5 7Q3 3 8 4L17 13Q26 3 28 5Q29 6 20 16Q30 26 26 27Q25 28 16 19Q6 31 4 27Q3 26 13 16Z"/></svg>`;
const check = `<svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" fill="currentColor"><path d="M2 16Q2 12 5 14L12 21Q22 6 30 3Q31 4 29 6Q20 16 14 27Q12 30 10 27Z"/></svg>`;
const bulb = `<svg aria-hidden="true" width="31" height="34" viewBox="0 0 32 36" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.1"><path d="M12 26C12 21 7 21 7 15a9 9 0 0 1 18 0c0 6-5 7-5 11l-8 1Zm1 4 7-1m-6 4 4-.5M2 16l2-.5M4 6l2 2m9-6v1m12 4 2-2m-1 10 2-.5"/><path d="m13 15 3 3 3-4m-3 4v7" stroke-width="1.6"/></svg>`;

function renderComic({ src, alt }) {
  return `<img src="${src}" alt="${alt}" width="1536" height="1024" draggable="false">`;
}

function renderExample({ word, sentence, reason }, index) {
  const before = sentence.replace("*", "<del>i forhold til</del>");
  const after = word ? sentence.replace("*", `<ins>${word}</ins>`) : sentence.replace("* ", "");
  return `<article id="eksempel-${index + 1}" class="example">
    <div class="compare">
      <p class="before">${cross}<span><span class="sr-only">Før. </span>${before}</span></p>
      <p class="after">${check}<span><span class="sr-only">Etter. </span>${after}</span></p>
    </div>
    <div class="reason">
      <h3>${bulb}${word ? `Hvorfor «${word}»?` : "Hvorfor stryke alt?"}</h3>
      <p>${reason}</p>
    </div>
  </article>`;
}

function renderQuestion({ options, variants }, index) {
  // Første variant kan leses uten JavaScript.
  const { text, answer, reason } = variants[0];
  return `<article class="question">
    <p class="count">Spørsmål ${index + 1} av ${questionGroups.length}</p>
    <h3 tabindex="-1">${text}</h3>
    <div class="answers" hidden>
      ${options.map(option => `<button type="button" class="pill">${option}</button>`).join("")}
    </div>
    <details>
      <summary>Vis svar</summary>
      <div class="solution" id="svar-${index + 1}">
        <p class="feedback"></p>
        <p>Riktig svar er <strong>${answer}</strong>. <span>${reason}</span></p>
      </div>
    </details>
    <script type="application/json">${JSON.stringify(variants).replaceAll("<", "\\u003c")}</script>
  </article>`;
}

export function renderPage(route, lang, { siteUrl, isDevelopment }) {
  const metadata = renderMetadata({
    siteName: "i.forholdtil.no",
    title: "I forhold til – hva kan du si i stedet?",
    description: "Hvorfor si «om» når du kan høres ut som et helt departement? Se ti alternativer til «i forhold til», lær når uttrykket passer, og test deg selv.",
    url: siteUrl,
    locale: "nb_NO",
    image: {
      url: new URL("/deling.jpg", siteUrl).href,
      alt: "En forvirret byråkrat streker under «I forhold til» med en rød blyant. Hva kan du si i stedet?",
      type: "image/jpeg",
      width: 1200,
      height: 630,
    },
  });
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  ${metadata}
  ${isDevelopment ? '<meta name="robots" content="noindex">' : ""}
  <link rel="icon" href="blyant.svg" type="image/svg+xml">
  <link rel="stylesheet" href="stil.css">
  <script src="side.js" defer></script>
</head>
<body id="topp">
  <a class="skip" href="#innhold">Hopp til innholdet</a>
  <header class="wrap">
    <a class="logo" href="#topp"><img src="blyant.svg" width="41" height="41" alt="">i.forholdtil.no</a>
    <nav aria-label="Hovedmeny">
      <a href="#eksempler">Eksempler</a>
      <a href="#huskeregel">Huskeregelen</a>
      <a href="#test" class="test-link">Test deg selv ${arrow}</a>
    </nav>
  </header>
  <main class="wrap" id="innhold">
    <section class="hero" aria-labelledby="tittel">
      <div>
        <h1 id="tittel">I forhold til<svg aria-hidden="true" viewBox="0 0 600 26" preserveAspectRatio="none">
          <path d="M2 20Q102 1 347 3Q480 3 598 13L578 14L593 16Q310 3 46 23L64 20L9 25Z"/>
          <path d="M100 24Q266 6 471 14Q305 12 100 24M19 16Q107 2 299 1Q111 4 19 16"/>
        </svg></h1>
        <p>Hvorfor si «om» når du kan bruke tre ord og høres ut som et helt departement?</p>
        <a class="action" href="#eksempler">Finn et bedre ord ${arrow}</a>
      </div>
      <div class="comic">
        <template id="regular-comics">${comics.map(renderComic).join("")}</template>
        <template id="sos-comic">${renderComic(sosComic)}</template>
        <noscript>${renderComic(comics[0])}</noscript>
        <button type="button" class="comic-toggle" aria-expanded="false" aria-controls="signal" hidden></button>
        <button type="button" id="signal" data-code="...---..." hidden
          aria-label="Tre korte, tre lange, tre korte. Trykk kort eller hold inne. Du kan også bruke punktum og bindestrek."></button>
        <span class="sr-only" role="status"></span>
      </div>
    </section>

    <section class="examples" id="eksempler" aria-labelledby="valg">
      <div class="section-head">
        <h2 id="valg">Hva kan du si i stedet?</h2>
        <div class="controls" hidden>
          <span class="position"></span>
          <button type="button" aria-label="Forrige eksempel">${arrow}</button>
          <button type="button" aria-label="Neste eksempel">${arrow}</button>
        </div>
      </div>
      <div class="words" role="group" aria-label="Velg et alternativ" hidden>
        ${examples.map(({ word }, index) => `<button type="button" class="pill" aria-controls="eksempel-${index + 1}">${word || "Stryk det"}</button>`).join("")}
      </div>
      <div class="sheets" aria-live="polite" aria-atomic="true">
        ${examples.map(renderExample).join("")}
      </div>
    </section>

    <section class="rule" id="huskeregel" aria-labelledby="regel">
      <div>
        <p class="count">Huskeregelen</p>
        <h2 id="regel">Sammenligner du noe?</h2>
        <p>Prøv å sette inn «sammenlignet med» eller «sett opp mot». Gir setningen fortsatt mening, kan du som regel beholde «i forhold til».</p>
        <p>«Vi må gjøre noe i forhold til sjefen» er verre. Skal vi snakke <b>med</b> sjefen, klage <b>på</b> sjefen eller gjøre jobben <b>for</b> sjefen?</p>
      </div>
      <figure>
        <blockquote>«Kantina er liten <em>i forhold til</em> antallet ansatte.»</blockquote>
        <figcaption>Her passer uttrykket. Du vurderer størrelsen på kantina opp mot hvor mange som skal spise der.</figcaption>
      </figure>
    </section>

    <section id="test" class="quiz" aria-labelledby="proeve">
      <h2 id="proeve">Test deg selv</h2>
      <p>Hva passer best i den tomme plassen?</p>
      <div class="paper">
        ${questionGroups.map(renderQuestion).join("")}
        <div class="result" hidden>
          <h3 tabindex="-1"></h3>
          <p></p>
        </div>
        <button class="action next" type="button" hidden><span>Neste spørsmål</span> ${arrow}</button>
      </div>
    </section>
  </main>
  <footer class="wrap">
    <span>Det var alt i forhold til dette.</span>
    <a href="#topp">Til toppen ${arrow}</a>
  </footer>
</body>
</html>
`;
}
