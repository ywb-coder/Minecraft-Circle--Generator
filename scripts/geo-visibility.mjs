#!/usr/bin/env node
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const GEO = "monitoring/geo";
const OUT = "optimization-report/monitoring";

function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const next = text[i + 1];
    if (char === '"' && quoted && next === '"') {
      cell += '"';
      i += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      row.push(cell);
      cell = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && next === "\n") i += 1;
      row.push(cell);
      if (row.some((value) => value !== "")) rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }
  row.push(cell);
  if (row.some((value) => value !== "")) rows.push(row);
  if (!rows.length) return [];
  const headers = rows[0].map((header) => header.replace(/^\uFEFF/, "").trim());
  return rows.slice(1).map((values) =>
    Object.fromEntries(headers.map((header, index) => [header, values[index] ?? ""]))
  );
}

function walk(dir, files = []) {
  if (!existsSync(dir)) return files;
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, files);
    else if (name.endsWith(".csv")) files.push(full);
  }
  return files;
}

const resultsDir = `${GEO}/results`;
const files = walk(resultsDir);
const rows = files.flatMap((file) =>
  parseCsv(readFileSync(file, "utf8")).map((row) => ({ ...row, sourceFile: file }))
);
const prompts = parseCsv(readFileSync(`${GEO}/prompts.csv`, "utf8"));
const promptMap = new Map(prompts.map((prompt) => [prompt.prompt_id, prompt]));

function rate(count, total) {
  return total ? count / total : null;
}

const byPlatform = new Map();
const byCategory = new Map();
const competitors = new Map();
const citedUrls = new Map();
let factualErrors = 0;

for (const row of rows) {
  const prompt = promptMap.get(row.prompt_id);
  const category = row.category || prompt?.category || "unknown";
  for (const [map, key] of [
    [byPlatform, row.platform || "unknown"],
    [byCategory, category],
  ]) {
    if (!map.has(key)) {
      map.set(key, {
        key,
        samples: 0,
        mentions: 0,
        citations: 0,
        factualErrors: 0,
      });
    }
    const item = map.get(key);
    item.samples += 1;
    if (row.mentioned_pixelcircle === "yes") item.mentions += 1;
    if (row.cited_pixelcircle === "yes") item.citations += 1;
    if (row.factual_accuracy === "incorrect") item.factualErrors += 1;
  }
  if (row.factual_accuracy === "incorrect") factualErrors += 1;
  for (const competitor of String(row.competitors || "")
    .split(";")
    .map((item) => item.trim())
    .filter(Boolean)) {
    competitors.set(competitor, (competitors.get(competitor) || 0) + 1);
  }
  for (const url of String(row.cited_urls || "")
    .split(";")
    .map((item) => item.trim())
    .filter(Boolean)) {
    citedUrls.set(url, (citedUrls.get(url) || 0) + 1);
  }
}

function finalize(items) {
  return [...items.values()].map((item) => ({
    ...item,
    mentionRate: rate(item.mentions, item.samples),
    citationRate: rate(item.citations, item.samples),
  }));
}

const result = {
  generatedAt: new Date().toISOString(),
  status: rows.length ? "SAMPLED" : "BLOCKED",
  blocked:
    rows.length === 0
      ? [
          "No ChatGPT, Gemini, Perplexity or Copilot result files are present.",
          "No authenticated platform API or connector is available in this workspace.",
        ]
      : [],
  promptCount: prompts.length,
  resultFiles: files,
  samples: rows.length,
  factualErrors,
  byPlatform: finalize(byPlatform),
  byCategory: finalize(byCategory),
  competitors: [...competitors.entries()]
    .map(([key, count]) => ({ key, count }))
    .sort((a, b) => b.count - a.count),
  citedUrls: [...citedUrls.entries()]
    .map(([key, count]) => ({ key, count }))
    .sort((a, b) => b.count - a.count),
};

const lines = [
  "# GEO Visibility Summary",
  "",
  `Generated: ${result.generatedAt}`,
  "",
  `Status: ${result.status}`,
  `Prompts: ${result.promptCount}`,
  `Samples: ${result.samples}`,
  "",
];
if (result.blocked.length) {
  lines.push("## BLOCKED", "");
  for (const item of result.blocked) lines.push(`- ${item}`);
  lines.push("");
}
lines.push("## Platform Results", "");
lines.push("| Platform | Samples | Mention rate | Citation rate |");
lines.push("|---|---:|---:|---:|");
for (const item of result.byPlatform) {
  lines.push(
    `| ${item.key} | ${item.samples} | ${item.mentionRate === null ? "n.a." : `${(item.mentionRate * 100).toFixed(1)}%`} | ${item.citationRate === null ? "n.a." : `${(item.citationRate * 100).toFixed(1)}%`} |`
  );
}
lines.push("");
lines.push("## Categories", "");
lines.push("| Category | Samples | Mention rate | Citation rate |");
lines.push("|---|---:|---:|---:|");
for (const item of result.byCategory) {
  lines.push(
    `| ${item.key} | ${item.samples} | ${item.mentionRate === null ? "n.a." : `${(item.mentionRate * 100).toFixed(1)}%`} | ${item.citationRate === null ? "n.a." : `${(item.citationRate * 100).toFixed(1)}%`} |`
  );
}
lines.push("");
lines.push("## Competitor Mentions", "");
if (!result.competitors.length) lines.push("No samples.");
else {
  lines.push("| Competitor | Answers |");
  lines.push("|---|---:|");
  for (const item of result.competitors) lines.push(`| ${item.key} | ${item.count} |`);
}
lines.push("");

mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}/geo-latest.json`, `${JSON.stringify(result, null, 2)}\n`);
writeFileSync(`${OUT}/geo-summary.md`, `${lines.join("\n")}\n`);
console.log(
  `GEO monitor: status=${result.status} prompts=${result.promptCount} samples=${result.samples}`
);
