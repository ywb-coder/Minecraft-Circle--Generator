#!/usr/bin/env node
/**
 * Post-build Markdown mirrors for every sitemap page.
 *
 * For each exported HTML page this writes a sibling `.md` (e.g. `/index.md`,
 * `/circle/15/index.md`) with the page's readable content, and inserts a
 * `<link rel="alternate" type="text/markdown">` into the HTML head. AI agents
 * and content-negotiation-style clients can read the Markdown version without
 * parsing the interactive tool markup.
 *
 * Run after `next build` + `scripts/clean-rsc.mjs` (part of `npm run build`).
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT = path.join(ROOT, "out");
const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://pixelcircle.online").replace(/\/$/, "");

if (!fs.existsSync(OUT)) {
  console.error("out/ missing — run next build first");
  process.exit(1);
}

const ENTITIES = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  mdash: "—",
  ndash: "–",
  hellip: "…",
  rsquo: "’",
  lsquo: "‘",
  rdquo: "”",
  ldquo: "“",
};

function decode(text) {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&([a-z]+);/gi, (m, name) => ENTITIES[name.toLowerCase()] ?? m);
}

function stripTags(html) {
  return decode(html.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
}

function toMarkdown(html) {
  let body = html;
  const main = body.match(/<main[\s>][\s\S]*?<\/main>/i);
  if (main) body = main[0];

  // Drop non-content elements entirely.
  body = body
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<svg[\s\S]*?<\/svg>/gi, "")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, "")
    .replace(/<(nav|form|select|label|button|input|textarea|canvas|iframe)[\s\S]*?<\/\1>/gi, "")
    .replace(/<(input|img|hr|br|source|meta|link)[^>]*>/gi, (tag) => {
      if (/^<br/i.test(tag)) return "\n";
      if (/^<hr/i.test(tag)) return "\n\n---\n\n";
      const alt = tag.match(/alt="([^"]*)"/i);
      const src = tag.match(/src="([^"]*)"/i);
      if (!alt || !alt[1] || !src || !src[1]) return "";
      const url = src[1].startsWith("http") ? src[1] : `${SITE}${src[1]}`;
      return `\n\n![${decode(alt[1])}](${url})\n\n`;
    });

  // Headings.
  body = body.replace(/<h([1-4])[^>]*>([\s\S]*?)<\/h\1>/gi, (_, level, inner) => {
    const text = stripTags(inner);
    return text ? `\n\n${"#".repeat(Number(level))} ${text}\n\n` : "";
  });

  // Tables: emit a compact GFM table per <table>.
  body = body.replace(/<table[^>]*>([\s\S]*?)<\/table>/gi, (_, table) => {
    const rows = [...table.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)].map((m) =>
      [...m[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/gi)].map((c) =>
        stripTags(c[1]).replace(/\|/g, "\\|")
      )
    ).filter((cells) => cells.length > 0);
    if (rows.length === 0) return "";
    const lines = [`| ${rows[0].join(" | ")} |`];
    if (/<th/i.test(table)) lines.push(`| ${rows[0].map(() => "---").join(" | ")} |`);
    for (let i = 1; i < rows.length; i++) lines.push(`| ${rows[i].join(" | ")} |`);
    return `\n\n${lines.join("\n")}\n\n`;
  });

  // Lists.
  body = body.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_, inner) => {
    const text = stripTags(inner);
    return text ? `\n- ${text}` : "";
  });
  body = body.replace(/<\/?(ul|ol|dl|dt|dd)[^>]*>/gi, "\n");

  // Paragraphs and block containers.
  body = body.replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, (_, inner) => {
    const text = stripTags(inner);
    return text ? `\n\n${text}\n\n` : "";
  });
  body = body.replace(/<\/?(section|div|article|header|footer|main|aside)[^>]*>/gi, "\n");

  // Inline emphasis / code / links.
  body = body.replace(/<(strong|b)[^>]*>([\s\S]*?)<\/\1>/gi, "**$2**");
  body = body.replace(/<(em|i)[^>]*>([\s\S]*?)<\/\1>/gi, "*$2*");
  body = body.replace(/<code[^>]*>([\s\S]*?)<\/code>/gi, "`$1`");
  body = body.replace(/<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, inner) => {
    const text = stripTags(inner);
    if (!text) return "";
    if (href.startsWith("http")) return `[${text}](${href})`;
    return `[${text}](${SITE}${href.startsWith("/") ? href : `/${href}`})`;
  });
  body = body.replace(/<(pre)[^>]*>([\s\S]*?)<\/pre>/gi, (_, __, inner) => {
    const text = decode(inner.replace(/<[^>]+>/g, ""));
    return `\n\n\`\`\`\n${text.trim()}\n\`\`\`\n\n`;
  });

  // Remaining tags.
  body = body.replace(/<[^>]+>/g, " ");
  body = decode(body);

  // Whitespace cleanup.
  body = body
    .split("\n")
    .map((line) => line.replace(/[ \t]+/g, " ").trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  // Deduplicate consecutive identical bullet/table rows without blank lines.
  body = body.replace(/(\n- [^\n]+)(\1)+/g, "$1");
  return body;
}

function pageFile(urlPath) {
  // urlPath always begins and ends with "/"
  const clean = urlPath.replace(/^\/+|\/+$/g, "");
  return clean ? path.join(OUT, clean, "index.html") : path.join(OUT, "index.html");
}

function mdFile(urlPath) {
  const clean = urlPath.replace(/^\/+|\/+$/g, "");
  return clean ? path.join(OUT, clean, "index.md") : path.join(OUT, "index.md");
}

function mdHref(urlPath) {
  const clean = urlPath.replace(/^\/+|\/+$/g, "");
  return clean ? `/${clean}/index.md` : "/index.md";
}

let count = 0;
const sitemap = fs.readFileSync(path.join(OUT, "sitemap.xml"), "utf8");
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => {
  const u = new URL(m[1]);
  return u.pathname.endsWith("/") ? u.pathname : `${u.pathname}/`;
});

for (const urlPath of paths) {
  const htmlPath = pageFile(urlPath);
  if (!fs.existsSync(htmlPath)) continue;
  const html = fs.readFileSync(htmlPath, "utf8");
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const descMatch = html.match(/<meta name="description" content="([^"]*)"/i);
  const title = titleMatch ? decode(titleMatch[1]).trim() : urlPath;
  const description = descMatch ? decode(descMatch[1]).trim() : "";
  const canonical = `${SITE}${urlPath}`;

  let body = toMarkdown(html);
  // The rendered page starts with its own H1; avoid duplicating the title.
  const lead = body.match(/^# ([^\n]+)\n+/);
  if (lead && stripTags(lead[1]).toLowerCase() === stripTags(title).toLowerCase()) {
    body = body.slice(lead[0].length);
  }
  const md = [
    `# ${title}`,
    "",
    `> Source: ${canonical}`,
    description ? "" : null,
    description ? description : null,
    "",
    body,
    "",
  ]
    .filter((line) => line !== null)
    .join("\n");

  const outPath = mdFile(urlPath);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, md, "utf8");

  // Inject the alternate link for clients that read HTML head links.
  const link = `<link rel="alternate" type="text/markdown" href="${mdHref(urlPath)}"/>`;
  if (!html.includes('type="text/markdown"')) {
    fs.writeFileSync(htmlPath, html.replace(/<\/head>/i, `${link}</head>`), "utf8");
  }
  count++;
}

console.log(`Markdown mirrors: ${count} pages (.md siblings + alternate links)`);
