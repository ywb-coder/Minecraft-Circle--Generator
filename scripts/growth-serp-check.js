#!/usr/bin/env node
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const QUERIES = [
  "minecraft circle blueprint",
  "minecraft circle generator layers",
  "minecraft sphere blueprint",
  "minecraft dome generator",
  "minecraft circle generator png download",
  "minecraft building guide circle",
];

function csvCell(value) {
  return `"${String(value ?? "").replace(/"/g, '""')}"`;
}

async function main() {
  const browser = await chromium.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: true,
  });
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    locale: "en-US",
  });
  const rows = [];
  try {
    for (const query of QUERIES) {
      const url = `https://cn.bing.com/search?q=${encodeURIComponent(query)}&mkt=en-US&count=20`;
      let results = [];
      let note = "";
      try {
        await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
        await page.waitForTimeout(1200);
        results = await page
          .locator("li.b_algo h2 a")
          .evaluateAll((links) =>
            links
              .map((link) => ({
                url: link.href,
                title: (link.textContent || "").trim(),
              }))
              .filter((item) => item.url.startsWith("http"))
              .slice(0, 20)
          );
      } catch (error) {
        note = `navigation blocked: ${error.message.slice(0, 120)}`;
      }
      if (!results.length) {
        rows.push({
          date: "2026-12-09",
          engine: "bing",
          query,
          position: "",
          url: "",
          title: "",
          note: note || "no public results parsed",
        });
      } else {
        results.forEach((result, index) => {
          rows.push({
            date: "2026-12-09",
            engine: "bing",
            query,
            position: index + 1,
            url: result.url,
            title: result.title,
            note,
          });
        });
      }
    }
  } finally {
    await browser.close();
  }

  const output = path.resolve("docs/gsc/p4-growth-serp-20261209.csv");
  fs.mkdirSync(path.dirname(output), { recursive: true });
  const header = "date,engine,query,position,url,title,note";
  const csv = [
    header,
    ...rows.map((row) =>
      [
        row.date,
        row.engine,
        csvCell(row.query),
        row.position,
        csvCell(row.url),
        csvCell(row.title),
        csvCell(row.note),
      ].join(",")
    ),
  ].join("\n");
  fs.writeFileSync(output, `${csv}\n`, "utf8");
  console.log(`Growth SERP: rows=${rows.length} output=${output}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
