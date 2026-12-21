#!/usr/bin/env node
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const OUT = "out";
const errors = [];
const titleRoutes = new Map();

function walk(dir, files = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      if (name !== "_next") walk(full, files);
    } else if (name === "index.html") {
      files.push(full);
    }
  }
  return files;
}

function routeOf(file) {
  const rel = relative(OUT, file).split(sep).join("/");
  const route = rel.replace(/\/index\.html$/, "");
  if (!route) return "/";
  return `/${route.replace(/\/+$/, "")}/`;
}

function decode(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'");
}

function normalize(value) {
  return decode(value).replace(/\s+/g, " ").trim();
}

function expectedDimensions(route) {
  const oval = route.match(/\/oval\/(\d+)\/(\d+)\/$/);
  if (oval) return `${oval[1]}x${oval[2]}`;
  const torus = route.match(/\/torus\/(\d+)\/(\d+)\/$/);
  if (torus) return `${torus[1]}x${torus[2]}`;
  const ellipsoid = route.match(/\/ellipsoid\/(\d+)\/(\d+)\/(\d+)\/$/);
  if (ellipsoid) return `${ellipsoid[1]}x${ellipsoid[2]}x${ellipsoid[3]}`;
  const circle = route.match(/\/(?:circle|sphere|dome)\/(\d+)\/$/);
  if (circle) return `${circle[1]}x${circle[1]}`;
  return null;
}

for (const file of walk(OUT)) {
  const route = routeOf(file);
  const html = readFileSync(file, "utf8");
  const dims = expectedDimensions(route);
  if (dims) {
    const title = decode((html.match(/<title>(.*?)<\/title>/s) || [])[1] || "");
    const h1 = decode((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || "");
    const description = decode(
      (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || ""
    );
    const canonical = decode(
      (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] || ""
    );
    if (title) {
      if (!titleRoutes.has(title)) titleRoutes.set(title, []);
      titleRoutes.get(title).push(route);
    }
    if (!title.includes(dims)) errors.push(`${route}: title missing ${dims}`);
    if (!h1.includes(dims)) errors.push(`${route}: H1 missing ${dims}`);
    if (!description) {
      errors.push(`${route}: missing meta description`);
    } else if (description.length > 160) {
      errors.push(`${route}: meta description is ${description.length} characters`);
    }
    if (canonical !== `https://pixelcircle.online${route}`) {
      errors.push(`${route}: canonical mismatch (${canonical || "missing"})`);
    }
  }

  const visible = normalize(
    html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ")
  );
  for (const script of html.matchAll(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g
  )) {
    let data;
    try {
      data = JSON.parse(script[1]);
    } catch (error) {
      errors.push(`${route}: invalid JSON-LD (${error.message})`);
      continue;
    }
    if (data["@type"] === "FAQPage") {
      for (const item of data.mainEntity || []) {
        if (item.name && !visible.includes(normalize(item.name))) {
          errors.push(`${route}: FAQ question not visible: ${item.name}`);
        }
        const answer = item.acceptedAnswer?.text;
        if (answer && !visible.includes(normalize(answer))) {
          errors.push(`${route}: FAQ answer not visible: ${item.name}`);
        }
      }
    }
  }
}

for (const [title, routes] of titleRoutes) {
  if (routes.length > 1) {
    errors.push(`duplicate title: ${title} (${routes.join(", ")})`);
  }
}

for (const file of ["llms.txt", "llms-full.txt"]) {
  const body = readFileSync(join(OUT, file), "utf8");
  for (const match of body.matchAll(/https:\/\/pixelcircle\.online\/[^\s)|]+/g)) {
    const url = match[0].replace(/[.,;]+$/, "");
    const parsed = new URL(url);
    const rel = decodeURIComponent(parsed.pathname).replace(/^\/+/, "");
    const target = rel
      ? rel.endsWith("/")
        ? join(OUT, rel, "index.html")
        : join(OUT, rel)
      : join(OUT, "index.html");
    if (!existsSync(target)) errors.push(`${file}: broken internal URL ${url}`);
  }
}

const bannedContent = [
  "1143 blocks",
  "1143 bloc",
  " 570 blocks",
  " 570 bloc",
  "every size from 5 to 256",
  "widen to the equator",
];
for (const file of walk(OUT)) {
  const html = readFileSync(file, "utf8");
  for (const phrase of bannedContent) {
    if (html.includes(phrase)) {
      errors.push(`${routeOf(file)}: contains stale phrase "${phrase}"`);
    }
  }
}

function datasetFor(route) {
  const html = readFileSync(join(OUT, route, "index.html"), "utf8");
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map((match) => JSON.parse(match[1]))
    .find((item) => item["@type"] === "Dataset");
}

const factChecks = [
  {
    route: "circle/15",
    expected: {
      dimensions: "15x15",
      depth: 1,
      blockCount: 40,
      outlineBlockCount: 40,
      firstLayerBlockCount: 40,
      totalBlockCount: 40,
      layerCount: 0,
    },
    absent: [],
  },
  {
    route: "oval/15/7",
    expected: {
      dimensions: "15x7",
      depth: 1,
      blockCount: 32,
      outlineBlockCount: 32,
      firstLayerBlockCount: 32,
      totalBlockCount: 32,
      layerCount: 0,
    },
    absent: [],
  },
  {
    route: "sphere/15",
    expected: {
      dimensions: "15x15",
      depth: 15,
      blockCount: 530,
      firstLayerBlockCount: 21,
      totalBlockCount: 530,
      layerCount: 15,
    },
    absent: ["outlineBlockCount"],
  },
  {
    route: "dome/15",
    expected: {
      dimensions: "15x15",
      depth: 8,
      blockCount: 285,
      firstLayerBlockCount: 40,
      totalBlockCount: 285,
      layerCount: 8,
    },
    absent: ["outlineBlockCount"],
  },
  {
    route: "torus/21/4",
    expected: {
      dimensions: "21x4",
      depth: 4,
      tubeDiameter: 4,
      blockCount: 456,
      firstLayerBlockCount: 132,
      totalBlockCount: 456,
      layerCount: 4,
    },
    absent: ["outlineBlockCount"],
  },
  {
    route: "ellipsoid/15/11/7",
    expected: {
      dimensions: "15x11x7",
      depth: 7,
      blockCount: 278,
      firstLayerBlockCount: 31,
      totalBlockCount: 278,
      layerCount: 7,
    },
    absent: ["outlineBlockCount"],
  },
];

for (const { route, expected, absent } of factChecks) {
  const dataset = datasetFor(route);
  const measured = Object.fromEntries(
    (dataset?.variableMeasured || []).map((item) => [item.name, item.value])
  );
  for (const [name, value] of Object.entries(expected)) {
    if (measured[name] !== value) {
      errors.push(`${route}: ${name} is ${measured[name]}, expected ${value}`);
    }
  }
  for (const name of absent) {
    if (name in measured) errors.push(`${route}: ${name} should be absent`);
  }
}

if (errors.length) {
  console.error(`Content fact check failed: ${errors.length} issue(s)`);
  for (const error of errors.slice(0, 50)) console.error(`- ${error}`);
  process.exit(1);
}

const pages = walk(OUT).length;
const llmsUrls = new Set(
  ["llms.txt", "llms-full.txt"].flatMap((file) =>
    [...readFileSync(join(OUT, file), "utf8").matchAll(/https:\/\/pixelcircle\.online\/[^\s)|]+/g)].map(
      (match) => match[0].replace(/[.,;]+$/, "")
    )
  )
);
console.log(
  `Content fact check passed: ${pages} HTML pages, ${llmsUrls.size} unique llms URLs, FAQ/metadata/schema checks clean.`
);
