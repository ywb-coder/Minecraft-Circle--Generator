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

const ROOT = "monitoring/seo";
const OUT = "optimization-report/monitoring";
const BRAND = /\b(circlegen|pixelcircle(?:\.online)?|pixel circle online)\b/i;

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

function number(value) {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function normalizePage(page) {
  if (!page) return "";
  const withLeading = page.startsWith("/") ? page : `/${page}`;
  return withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
}

function weekOf(date) {
  const value = new Date(`${date}T00:00:00Z`);
  const day = value.getUTCDay();
  const offset = day === 0 ? -6 : 1 - day;
  value.setUTCDate(value.getUTCDate() + offset);
  return value.toISOString().slice(0, 10);
}

function add(map, key, record) {
  if (!map.has(key)) {
    map.set(key, {
      key,
      clicks: 0,
      impressions: 0,
      weightedPosition: 0,
      sessions: 0,
      engagedSessions: 0,
      engagementTime: 0,
    });
  }
  const item = map.get(key);
  item.clicks += number(record.clicks);
  item.impressions += number(record.impressions);
  item.weightedPosition += number(record.position) * number(record.impressions);
  item.sessions += number(record.sessions);
  item.engagedSessions += number(record.engaged_sessions);
  item.engagementTime += number(record.engagement_time_seconds);
}

function finalize(item) {
  return {
    ...item,
    ctr: item.impressions ? item.clicks / item.impressions : null,
    averagePosition: item.impressions
      ? item.weightedPosition / item.impressions
      : null,
    engagementRate: item.sessions
      ? item.engagedSessions / item.sessions
      : null,
    averageEngagementSeconds: item.sessions
      ? item.engagementTime / item.sessions
      : null,
  };
}

function renderMarkdown(result) {
  const lines = [
    "# Weekly SEO Summary",
    "",
    `Generated: ${result.generatedAt}`,
    "",
    `Data status: ${result.dataStatus}`,
    "",
  ];
  if (result.blocked.length) {
    lines.push("## BLOCKED", "");
    for (const item of result.blocked) lines.push(`- ${item}`);
    lines.push("");
  }
  lines.push("## Totals", "");
  lines.push("| Metric | Value |");
  lines.push("|---|---:|");
  lines.push(`| Clicks | ${result.totals.clicks} |`);
  lines.push(`| Impressions | ${result.totals.impressions} |`);
  lines.push(
    `| CTR | ${result.totals.ctr === null ? "n.a." : `${(result.totals.ctr * 100).toFixed(2)}%`} |`
  );
  lines.push("");
  lines.push("## Brand split", "");
  lines.push("| Segment | Clicks | Impressions |");
  lines.push("|---|---:|---:|");
  for (const item of result.brandSplit) {
    lines.push(`| ${item.segment} | ${item.clicks} | ${item.impressions} |`);
  }
  lines.push("");
  lines.push("## Queries", "");
  lines.push("| Query | Clicks | Impressions | Position |");
  lines.push("|---|---:|---:|---:|");
  for (const item of result.queries.slice(0, 20)) {
    lines.push(
      `| ${item.key} | ${item.clicks} | ${item.impressions} | ${item.averagePosition?.toFixed(2) ?? "n.a."} |`
    );
  }
  lines.push("");
  lines.push("## Landing pages", "");
  lines.push("| Page | Clicks | Impressions | CTR | Position |");
  lines.push("|---|---:|---:|---:|---:|");
  for (const item of result.pages.slice(0, 20)) {
    lines.push(
      `| ${item.key} | ${item.clicks} | ${item.impressions} | ${item.ctr === null ? "n.a." : `${(item.ctr * 100).toFixed(2)}%`} | ${item.averagePosition?.toFixed(2) ?? "n.a."} |`
    );
  }
  lines.push("");
  lines.push("## CTR and position change", "");
  lines.push(`Status: ${result.ctrChanges.status}`);
  lines.push("");
  if (result.ctrChanges.status === "AVAILABLE") {
    lines.push("| Grain | Key | CTR change | Position change |");
    lines.push("|---|---|---:|---:|");
    for (const item of result.ctrChanges.queries) {
      lines.push(
        `| query | ${item.key} | ${item.ctrChange === null ? "n.a." : `${(item.ctrChange * 100).toFixed(2)}pp`} | ${item.positionChange === null ? "n.a." : item.positionChange.toFixed(2)} |`
      );
    }
    for (const item of result.ctrChanges.pages) {
      lines.push(
        `| page | ${item.key} | ${item.ctrChange === null ? "n.a." : `${(item.ctrChange * 100).toFixed(2)}pp`} | ${item.positionChange === null ? "n.a." : item.positionChange.toFixed(2)} |`
      );
    }
    lines.push("");
  }
  lines.push("## Observation pages", "");
  if (!result.observations.length) lines.push("No matching observation page rows.");
  else {
    lines.push("| Group | Page | Clicks | Impressions |");
    lines.push("|---|---|---:|---:|");
    for (const item of result.observations) {
      lines.push(`| ${item.group} | ${item.key} | ${item.clicks} | ${item.impressions} |`);
    }
  }
  lines.push("");
  return `${lines.join("\n")}\n`;
}

const useBaseline = process.argv.includes("--baseline") || !walk(`${ROOT}/imports`).length;
const files = useBaseline
  ? walk(`${ROOT}/baseline`)
  : walk(`${ROOT}/imports`);
const records = files.flatMap((file) =>
  parseCsv(readFileSync(file, "utf8")).map((row) => ({ ...row, sourceFile: file }))
);

const observations = existsSync(`${ROOT}/observation-pages.csv`)
  ? parseCsv(readFileSync(`${ROOT}/observation-pages.csv`, "utf8")).map((row) => ({
      ...row,
      matcher: new RegExp(row.route_pattern),
    }))
  : [];

const queryMap = new Map();
const pageMap = new Map();
const weekMap = new Map();
const weeklyQueryMap = new Map();
const weeklyPageMap = new Map();
const countryMap = new Map();
const languageMap = new Map();
for (const record of records) {
  if (!record.date) continue;
  const report = record.report || (record.query ? "query" : "page");
  if (record.query && (report === "query" || report === "query_page")) {
    add(queryMap, record.query, record);
    add(weeklyQueryMap, `${weekOf(record.date)}|${record.query}`, record);
  }
  if (record.page && (report === "page" || report === "query_page")) {
    const page = normalizePage(record.page);
    add(pageMap, page, record);
    add(weeklyPageMap, `${weekOf(record.date)}|${page}`, record);
  }
  add(weekMap, weekOf(record.date), record);
  if (record.country) add(countryMap, record.country, record);
  if (record.language) add(languageMap, record.language, record);
}

const all = finalize(
  [...records].reduce(
    (acc, record) => {
      acc.clicks += number(record.clicks);
      acc.impressions += number(record.impressions);
      acc.weightedPosition += number(record.position) * number(record.impressions);
      acc.sessions += number(record.sessions);
      acc.engagedSessions += number(record.engaged_sessions);
      acc.engagementTime += number(record.engagement_time_seconds);
      return acc;
    },
    {
      key: "all",
      clicks: 0,
      impressions: 0,
      weightedPosition: 0,
      sessions: 0,
      engagedSessions: 0,
      engagementTime: 0,
    }
  )
);

const brandSplit = [
  {
    segment: "Brand",
    ...finalize(
      [...records]
        .filter((record) => record.query && BRAND.test(record.query))
        .reduce(
          (acc, record) => {
            acc.clicks += number(record.clicks);
            acc.impressions += number(record.impressions);
            acc.weightedPosition +=
              number(record.position) * number(record.impressions);
            acc.sessions += number(record.sessions);
            acc.engagedSessions += number(record.engaged_sessions);
            acc.engagementTime += number(record.engagement_time_seconds);
            return acc;
          },
          {
            key: "brand",
            clicks: 0,
            impressions: 0,
            weightedPosition: 0,
            sessions: 0,
            engagedSessions: 0,
            engagementTime: 0,
          }
        )
    ),
  },
];
brandSplit.push({
  segment: "Non-brand",
  clicks: all.clicks - brandSplit[0].clicks,
  impressions: all.impressions - brandSplit[0].impressions,
});

const observationRows = [];
for (const item of [...pageMap.values()].map(finalize)) {
  for (const observation of observations) {
    if (!observation.matcher.test(item.key)) continue;
    observationRows.push({
      group: observation.group,
      phase: observation.phase,
      key: item.key,
      clicks: item.clicks,
      impressions: item.impressions,
    });
  }
}

function changesFor(map) {
  const series = new Map();
  for (const item of [...map.values()].map(finalize)) {
    const separator = item.key.indexOf("|");
    const week = item.key.slice(0, separator);
    const key = item.key.slice(separator + 1);
    if (!series.has(key)) series.set(key, []);
    series.get(key).push({ ...item, week, key });
  }
  const changes = [];
  for (const [key, points] of series) {
    points.sort((a, b) => a.week.localeCompare(b.week));
    if (points.length < 2) continue;
    const previous = points[points.length - 2];
    const current = points[points.length - 1];
    changes.push({
      key,
      previousWeek: previous.week,
      currentWeek: current.week,
      previousCtr: previous.ctr,
      currentCtr: current.ctr,
      ctrChange:
        previous.ctr === null || current.ctr === null
          ? null
          : current.ctr - previous.ctr,
      previousPosition: previous.averagePosition,
      currentPosition: current.averagePosition,
      positionChange:
        previous.averagePosition === null || current.averagePosition === null
          ? null
          : current.averagePosition - previous.averagePosition,
    });
  }
  return changes;
}

const queryChanges = changesFor(weeklyQueryMap);
const pageChanges = changesFor(weeklyPageMap);

const result = {
  generatedAt: new Date().toISOString(),
  dataStatus: useBaseline ? "BASELINE_ONLY" : "IMPORTED_DATA",
  dataScope: useBaseline
    ? "Selected observed GSC landing/query rows from the user-provided 2026-11-09 to 2026-12-06 export."
    : "Normalized CSV imports from monitoring/seo/imports.",
  files,
  blocked: [
    "Search Console API credentials are not available.",
    "Bing Webmaster Tools API/export is not available.",
    "CrUX field data is not available.",
  ],
  totals: {
    clicks: all.clicks,
    impressions: all.impressions,
    ctr: all.ctr,
    averagePosition: all.averagePosition,
    sessions: all.sessions,
    engagementRate: all.engagementRate,
    averageEngagementSeconds: all.averageEngagementSeconds,
  },
  brandSplit,
  queries: [...queryMap.values()].map(finalize).sort((a, b) => b.impressions - a.impressions),
  pages: [...pageMap.values()].map(finalize).sort((a, b) => b.impressions - a.impressions),
  weeks: [...weekMap.values()].map(finalize).sort((a, b) => a.key.localeCompare(b.key)),
  countries: [...countryMap.values()].map(finalize).sort((a, b) => b.impressions - a.impressions),
  languages: [...languageMap.values()].map(finalize).sort((a, b) => b.impressions - a.impressions),
  ctrChanges: {
    queries: queryChanges,
    pages: pageChanges,
    status:
      queryChanges.length || pageChanges.length
        ? "AVAILABLE"
        : "INSUFFICIENT_HISTORY",
  },
  observations: observationRows,
};

mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}/seo-latest.json`, `${JSON.stringify(result, null, 2)}\n`);
writeFileSync(`${OUT}/weekly-summary.md`, renderMarkdown(result));
const snapshotDate = new Date().toISOString().slice(0, 10);
writeFileSync(
  `${OUT}/seo-${snapshotDate}.json`,
  `${JSON.stringify(result, null, 2)}\n`
);
console.log(
  `SEO monitor: status=${result.dataStatus} records=${records.length} clicks=${all.clicks} impressions=${all.impressions}`
);
