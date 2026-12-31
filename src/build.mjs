import { fileURLToPath, pathToFileURL } from "node:url";
import { buildSite } from "static-site-builder";
import { createSiteConfig } from "../site.config.mjs";

const sourceRoot = fileURLToPath(new URL("..", import.meta.url));

export function build({ root = sourceRoot, outputDir = "html", env = process.env } = {}) {
  return buildSite(createSiteConfig({ root, sourceRoot, outputDir, env }));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = await build();
  console.log(`Bygget ${result.outputDir} (${result.environment})`);
}
