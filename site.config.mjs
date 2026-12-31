import { renderPage } from "./src/render.mjs";

export const siteUrl = "https://i.forholdtil.no";

export function createSiteConfig({ root, sourceRoot, outputDir, env }) {
  return {
    root, sourceRoot, outputDir, env,
    siteUrl: env.SITE_URL || siteUrl,
    environment: env.SITE_DEPLOYMENT_ENV || "development",
    languages: ["nb"],
    routes: [{ path: "/" }],
    pagePath: () => "index.html",
    typeMaps: false,
    fallback: false,
    renderPage,
  };
}
