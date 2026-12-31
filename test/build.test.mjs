import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { build } from "../src/build.mjs";
import { examples, questions } from "../src/site-data.mjs";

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
  assert.equal(html.match(/<summary>Vis svar<\/summary>/g).length, questions.length);
  assert.ok(!html.includes(" * "));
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

test("Nytt bygg fjerner gamle filer, mens feil bevarer siste bygg", async t => {
  const { root, read } = await workspace(t);
  const { outputDir } = await build({ root, env: {} });
  await writeFile(join(outputDir, "eldre.html"), "gammel");
  await assert.rejects(build({ root, env: { SITE_URL: "https://eksempel.test/sti" } }), /siteUrl/);
  assert.equal(await read("eldre.html"), "gammel");
  await build({ root, env: {} });
  await assert.rejects(read("eldre.html"), { code: "ENOENT" });
});

test("Hvert alternativ er unikt, hver oppgave har ett gyldig svar", () => {
  assert.equal(new Set(examples.map(e => e.word)).size, examples.length);
  assert.ok(examples.some(e => !e.word));
  for (const { sentence } of examples) assert.equal(sentence.split("*").length, 2);
  for (const { answer, options } of questions) {
    assert.equal(new Set(options).size, options.length);
    assert.ok(options.includes(answer));
  }
  assert.ok(questions.some(q => q.answer === "i forhold til"));
});
