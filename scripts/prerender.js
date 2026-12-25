// Turns the client build into static pages: one HTML file per route, 404.html, sitemap and robots.txt.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");
const ssr = resolve(root, "dist-ssr");
const { notFoundPage, pages, render, siteUrl } = await import(
  pathToFileURL(resolve(ssr, "entry-server.js"))
);

const escapeHtml = (text) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const headFor = ({ title, description, path, jsonLd }, { indexed = true } = {}) => {
  const url = siteUrl + path;
  const image = `${siteUrl}/images/og.png`;
  const tags = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
  ];
  if (indexed) {
    tags.push(
      `<link rel="canonical" href="${url}" />`,
      `<meta property="og:type" content="${path === "/" ? "profile" : "article"}" />`,
      `<meta property="og:title" content="${escapeHtml(title)}" />`,
      `<meta property="og:description" content="${escapeHtml(description)}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:image" content="${image}" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:image:alt" content="Łukasz Piasecki, software engineer" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
    );
  } else {
    tags.push(`<meta name="robots" content="noindex" />`);
  }
  if (jsonLd) {
    const json = JSON.stringify(jsonLd).replaceAll("<", "\\u003c");
    tags.push(`<script type="application/ld+json">${json}</script>`);
  }
  return tags.join("\n    ");
};

const template = await readFile(resolve(dist, "index.html"), "utf8");
const headSlot = /<!--page-head-->.*<!--\/page-head-->/s;
const bodySlot = "<!--page-body-->";
if (!headSlot.test(template) || !template.includes(bodySlot)) {
  throw new Error("index.html has lost its page-head or page-body placeholder.");
}

const writePage = async (page, file, options) => {
  // Replacement functions, because "$" in a replacement string has a special meaning.
  const html = template
    .replace(headSlot, () => headFor(page, options))
    .replace(bodySlot, () => render(page));
  const target = resolve(dist, file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html);
};

for (const page of pages) {
  await writePage(page, page.path === "/" ? "index.html" : `${page.path.slice(1)}.html`);
}
await writePage(notFoundPage, "404.html", { indexed: false });

const urls = pages.map(({ path }) => `  <url><loc>${siteUrl}${path}</loc></url>`).join("\n");
await writeFile(
  resolve(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
await writeFile(
  resolve(dist, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
);
await rm(ssr, { recursive: true });

console.log(`Prerendered ${pages.length} pages and 404.html`);
