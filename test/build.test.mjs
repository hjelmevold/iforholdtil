import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { build } from "../src/build.mjs";
import { comics, examples, questionGroups, sosComic } from "../src/site-data.mjs";

async function workspace(t) {
  const root = await mkdtemp(join(tmpdir(), "iforholdtil-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const read = file => readFile(join(root, "html", file), "utf8");
  return { root, read };
}

test("Lokal bygging gir én bokmålsside uten indeksering, også på main", async t => {
  const { root, read } = await workspace(t);
  const result = await build({ root, env: { SITE_BUILD_REF: "refs/heads/main" } });
  assert.deepEqual(result.urls, ["https://i.forholdtil.no/"]);
  assert.match(await read("robots.txt"), /Disallow: \/\n/);
  const html = await read("index.html");
  assert.ok(html.includes('<html lang="nb">'));
  assert.ok(html.includes('<meta name="robots" content="noindex">'));
  assert.ok(html.includes('<link rel="canonical" href="https://i.forholdtil.no/">'));
  assert.equal(html.match(/class="example"/g).length, examples.length);
  assert.equal(html.match(/<summary>Vis svar<\/summary>/g).length, questionGroups.length);
  const groups = [...html.matchAll(/<script type="application\/json">(.+?)<\/script>/g)];
  assert.deepEqual(groups.map(match => JSON.parse(match[1])), questionGroups.map(group => group.variants));
  assert.ok(!html.includes(" * "));
  assert.equal(comics.length, 5);
  assert.equal(new Set(comics.map(comic => comic.src)).size, comics.length);
  const template = html.match(/<template id="regular-comics">(.*?)<\/template>/)[1];
  for (const { src, alt } of comics) {
    assert.ok(alt.trim());
    assert.ok(template.includes(`src="${src}" alt="${alt}"`));
  }
  assert.ok(html.includes(`<noscript><img src="${comics[0].src}"`));
});

test("SOS-tegningen ligger bare i sin egen mal, utenfor den vanlige trekningen", async t => {
  const { root, read } = await workspace(t);
  await build({ root, env: {} });
  const html = await read("index.html");
  assert.ok(!comics.some(comic => comic.src === sosComic.src));
  assert.ok(sosComic.alt.trim());
  assert.ok(html.includes(`<template id="sos-comic"><img src="${sosComic.src}" alt="${sosComic.alt}"`));
  assert.equal(html.split(sosComic.src).length, 2);
  assert.ok(html.includes('id="signal" data-code="...---..." hidden'));
});

test("Produksjonsadresse, revisjon og robots.txt følger byggemiljøet", async t => {
  const { root, read } = await workspace(t);
  const env = { SITE_URL: "https://eksempel.test", SITE_DEPLOYMENT_ENV: "production", SITE_BUILD_REF: "abc123" };
  await build({ root, env });
  assert.ok((await read("index.html")).includes('<link rel="canonical" href="https://eksempel.test/">'));
  assert.doesNotMatch(await read("index.html"), /noindex/);
  assert.ok((await read("sitemap.xml")).includes("<loc>https://eksempel.test/</loc>"));
  assert.ok((await read("robots.txt")).includes("Sitemap: https://eksempel.test/sitemap.xml"));
  assert.equal(JSON.parse(await read("deployment.json")).build_ref, "abc123");
});

test("Open Graph og Twitter bruker samme store delingsbilde fra nettstedet", async t => {
  const { root, read } = await workspace(t);
  const env = { SITE_URL: "https://eksempel.test", SITE_DEPLOYMENT_ENV: "production" };
  await build({ root, env });
  const html = await read("index.html");
  const url = "https://eksempel.test/deling.jpg";
  assert.ok(html.includes(`<meta property="og:image" content="${url}">`));
  assert.ok(html.includes('<meta property="og:image:type" content="image/jpeg">'));
  assert.ok(html.includes('<meta property="og:image:width" content="1200">'));
  assert.ok(html.includes('<meta property="og:image:height" content="630">'));
  assert.ok(html.includes('<meta name="twitter:card" content="summary_large_image">'));
  assert.ok(html.includes(`<meta name="twitter:image" content="${url}">`));
  const alt = html.match(/<meta property="og:image:alt" content="([^"]+)">/)?.[1];
  assert.ok(alt);
  assert.ok(html.includes(`<meta name="twitter:image:alt" content="${alt}">`));
  const image = await readFile(join(root, "html", "deling.jpg"));
  assert.ok(image.equals(await readFile(new URL("../static/deling.jpg", import.meta.url))));
});

test("Nytt bygg fjerner gamle filer, mens feil bevarer siste bygg", async t => {
  const { root, read } = await workspace(t);
  const { outputDir } = await build({ root, env: {} });
  await writeFile(join(outputDir, "eldre.html"), "gammel");
  await assert.rejects(build({ root, env: { SITE_URL: "https://eksempel.test/sti" } }), /siteUrl/);
  assert.equal(await read("eldre.html"), "gammel");
  await build({ root, env: {} });
  await assert.rejects(read("eldre.html"), { code: "ENOENT" });
});

test("Eksemplene har ulike alternativer og ett innsettingspunkt", () => {
  assert.equal(new Set(examples.map(e => e.word)).size, examples.length);
  assert.ok(examples.some(e => !e.word));
  for (const { sentence } of examples) assert.equal(sentence.split("*").length, 2);
});

test("Språkprøven har fem grupper med fem ulike spørsmål og felles svaralternativer", () => {
  assert.equal(questionGroups.length, 5);
  const prompts = new Set();
  for (const { options, variants } of questionGroups) {
    assert.equal(variants.length, 5);
    assert.equal(options.length, 3);
    assert.equal(new Set(options).size, options.length);
    for (const { text, answer, reason } of variants) {
      assert.equal(text.split("…").length, 2);
      assert.ok(options.includes(answer));
      assert.ok(reason.trim());
      prompts.add(text);
    }
  }
  assert.equal(prompts.size, 25);
});
