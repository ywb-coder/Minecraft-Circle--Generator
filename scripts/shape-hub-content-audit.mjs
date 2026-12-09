#!/usr/bin/env node
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LOCALES = ["en", "de", "es", "fr", "pt", "tr", "it", "ru", "pl", "id", "zh"];
const SHAPES = ["circle", "sphere", "dome", "oval", "torus", "ellipsoid"];

function stripHtml(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

const rows = [];
for (const locale of LOCALES) {
  for (const shape of SHAPES) {
    const route = locale === "en" ? `/${shape}/` : `/${locale}/${shape}/`;
    const file = join("out", locale === "en" ? "" : locale, shape, "index.html");
    const html = readFileSync(file, "utf8");
    const text = stripHtml(html);
    rows.push({
      route,
      locale,
      shape,
      visibleChars: text.length,
      h2Count: (html.match(/<h2\b/g) || []).length,
      tableCount: (html.match(/<table\b/g) || []).length,
      listItemCount: (html.match(/<li\b/g) || []).length,
      internalLinks: (html.match(/<a\b[^>]*href="\//g) || []).length,
    });
  }
}

const summary = {
  generatedAt: new Date().toISOString(),
  pages: rows.length,
  averageVisibleChars: Math.round(
    rows.reduce((sum, row) => sum + row.visibleChars, 0) / rows.length
  ),
  minimumVisibleChars: Math.min(...rows.map((row) => row.visibleChars)),
  maximumVisibleChars: Math.max(...rows.map((row) => row.visibleChars)),
  rows,
};

const outIndex = process.argv.indexOf("--out");
if (outIndex !== -1 && process.argv[outIndex + 1]) {
  writeFileSync(process.argv[outIndex + 1], `${JSON.stringify(summary, null, 2)}\n`);
}

console.log(
  `Shape hub content: pages=${summary.pages} avgChars=${summary.averageVisibleChars} min=${summary.minimumVisibleChars} max=${summary.maximumVisibleChars}`
);
