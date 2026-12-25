// Checks the prerendered site in dist/. Run "npm run build" first.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { siteUrl } from "../src/data/profile.js";

const dist = resolve(dirname(fileURLToPath(import.meta.url)), "../dist");
const htmlFiles = readdirSync(dist, { recursive: true })
  .filter((file) => file.endsWith(".html"))
  .map((file) => join(dist, file));
const read = (file) => readFileSync(file, "utf8");
const pathOf = (file) => {
  const path = `/${relative(dist, file).replaceAll("\\", "/").replace(/\.html$/, "")}`;
  return path === "/index" ? "/" : path;
};
const fileOf = (path) => {
  if (path === "/") return join(dist, "index.html");
  const file = join(dist, decodeURI(path));
  return existsSync(file) && !existsSync(`${file}.html`) ? file : `${file}.html`;
};
const matches = (html, pattern) => [...html.matchAll(pattern)].map(([, value]) => value);
const indexed = htmlFiles.filter((file) => pathOf(file) !== "/404");

test("every page has content, one h1 and its own metadata", () => {
  assert.ok(htmlFiles.length >= 7);
  const titles = new Set();
  for (const file of htmlFiles) {
    const html = read(file);
    const path = pathOf(file);
    assert.equal(matches(html, /(<h1)[\s>]/g).length, 1, `${path}: h1`);
    assert.doesNotMatch(html, /<!--\/?page-/, `${path}: unfilled placeholder`);
    titles.add(matches(html, /<title>(.*?)<\/title>/g)[0]);
  }
  assert.equal(titles.size, htmlFiles.length, "titles must be unique");
});

test("indexed pages have a canonical URL, a usable description and a preview image", () => {
  for (const file of indexed) {
    const html = read(file);
    const path = pathOf(file);
    assert.deepEqual(matches(html, /rel="canonical" href="(.*?)"/g), [siteUrl + path]);
    const [description] = matches(html, /name="description" content="(.*?)"/g);
    assert.ok(description.length >= 70 && description.length <= 170, `${path}: description`);
    const [image] = matches(html, /property="og:image" content="(.*?)"/g);
    assert.ok(existsSync(fileOf(image.replace(siteUrl, ""))), `${path}: og:image`);
    assert.ok(read(join(dist, "sitemap.xml")).includes(`<loc>${siteUrl}${path}</loc>`));
  }
  assert.match(read(join(dist, "404.html")), /name="robots" content="noindex"/);
});

test("internal links, anchors and images point to something that exists", () => {
  for (const file of htmlFiles) {
    const html = read(file);
    const urls = [
      ...matches(html, /\s(?:href|src)="([^"]*)"/g),
      ...matches(html, /\ssrcset="([^"]*)"/gi).flatMap((set) =>
        set.split(",").map((entry) => entry.trim().split(" ")[0]),
      ),
    ].filter((url) => /^[/#]/.test(url));
    assert.ok(urls.length > 0);
    for (const url of urls) {
      const [path, anchor] = url.split("#");
      const target = path ? fileOf(path) : file;
      assert.ok(existsSync(target), `${pathOf(file)} links to missing ${url}`);
      if (anchor) {
        assert.ok(read(target).includes(`id="${anchor}"`), `${pathOf(file)}: no anchor ${url}`);
      }
    }
  }
});

test("structured data on the home page is valid JSON about a person", () => {
  const [json] = matches(
    read(join(dist, "index.html")),
    /<script type="application\/ld\+json">(.*?)<\/script>/gs,
  );
  const data = JSON.parse(json);
  assert.equal(data["@type"], "ProfilePage");
  assert.equal(data.mainEntity["@type"], "Person");
  assert.ok(data.mainEntity.name);
});
