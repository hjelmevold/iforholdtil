import { readFile, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = new URL("../html/", import.meta.url);
const page = await readFile(new URL("index.html", root), "utf8");
const ids = [...page.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
const targets = new Set(ids);
if (ids.length !== targets.size) throw new Error("Flere elementer har samme id");

for (const [, id] of page.matchAll(/(?:aria-controls="|aria-labelledby="|href="#)([^"]+)"/g)) {
  if (!targets.has(id)) throw new Error(`Mangler mål for #${id}`);
}
for (const [, path] of page.matchAll(/(?:src|href)="([^"#]+)"/g)) {
  const url = new URL(path, root);
  if (url.protocol !== "file:") continue;
  if (!url.href.startsWith(root.href) || !(await stat(fileURLToPath(url))).isFile()) {
    throw new Error(`Ugyldig filreferanse til ${path}`);
  }
}
console.log("Lokale lenker og filreferanser er i orden.");
