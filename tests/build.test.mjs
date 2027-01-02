import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const html = fs.readFileSync("dist/index.html", "utf8");
const exists = url => fs.existsSync(path.join("dist", url.replace(/^\//, "").split(/[?#]/)[0]));

test("production HTML references existing local assets", () => {
  const urls = [...html.matchAll(/(?:src|href)="(\/[^"]+)"/g)].map(m => m[1]);
  assert.ok(urls.length > 10);
  for (const url of urls) assert.ok(exists(url), url);
});

test("navigation links resolve to section IDs", () => {
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]));
  const links = [...html.matchAll(/href="#([^"]+)"/g)].map(m => m[1]);
  assert.ok(links.length > 0);
  for (const id of links) assert.ok(ids.has(id), "#" + id);
});

test("self-hosted font files are present", () => {
  const fontFile = html.match(/href="(\/assets\/fonts\.[^"]+\.css)"/)?.[1];
  assert.ok(fontFile);
  const css = fs.readFileSync(path.join("dist", fontFile.slice(1)), "utf8");
  for (const [,url] of css.matchAll(/url\((\/assets\/[^)]+)\)/g)) assert.ok(exists(url), url);
});

test("gallery retains the production seventh photograph", () => {
  assert.match(html, /src="\/assets\/e0cf96e4fa755b0f\.jpg"/);
});
