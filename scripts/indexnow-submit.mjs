#!/usr/bin/env node
/**
 * Submit changed URLs to IndexNow (https://www.indexnow.org/).
 *
 * Usage:
 *   node scripts/indexnow-submit.mjs <url> [url...]
 *   node scripts/indexnow-submit.mjs --file changed-urls.txt
 *   node scripts/indexnow-submit.mjs --sitemap          # every sitemap URL
 *   node scripts/indexnow-submit.mjs --dry-run <url>    # print, don't send
 *
 * The verification key is discovered from public/<key>.txt (the file whose
 * name is 32 lowercase hex characters and whose contents equal that name),
 * so rotating the key only means replacing that one file. The key is a
 * public ownership proof by design, not a secret.
 *
 * Exit codes: 0 = success (or dry run), 1 = fetch/submission failure,
 * 2 = usage, configuration, or URL validation error.
 */
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HOST = "pixelcircle.online";
const ORIGIN = `https://${HOST}`;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const SITEMAP_URL = `${ORIGIN}/sitemap.xml`;
const MAX_URLS_PER_BATCH = 10_000; // IndexNow protocol limit per request.
const MAX_SITEMAP_FILES = 50; // Safety cap when following a sitemap index.
const FETCH_TIMEOUT_MS = 30_000;
const KEY_FILE_PATTERN = /^([0-9a-f]{32})\.txt$/;

const PUBLIC_DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "public");

class UsageError extends Error {}
class SubmissionError extends Error {}

const USAGE = `Usage:
  node scripts/indexnow-submit.mjs [options] <url> [url...]
  node scripts/indexnow-submit.mjs --file <path> [--file <path>...]
  node scripts/indexnow-submit.mjs --sitemap

Options:
  --file <path>   Read URLs from a file, one per line
                  (blank lines and lines starting with # are ignored).
                  May be repeated; may be combined with URL arguments.
  --sitemap       Fetch ${SITEMAP_URL} and submit every URL in it.
                  Only use this when explicitly intended (e.g. first
                  submission); normally submit only changed URLs.
  --dry-run       Print the JSON payload(s) that would be sent, send nothing.
  -h, --help      Show this help.

URLs must be absolute https://${HOST}/... URLs. Duplicates are removed.
At most ${MAX_URLS_PER_BATCH} URLs are sent per request; larger sets are batched.

Exit codes: 0 success/dry run, 1 fetch/submission failure,
            2 usage/configuration/validation error.`;

function parseArgs(argv) {
  const options = { urls: [], files: [], sitemap: false, dryRun: false };
  let positionalOnly = false;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (positionalOnly) {
      options.urls.push(arg);
    } else if (arg === "--") {
      positionalOnly = true;
    } else if (arg === "-h" || arg === "--help") {
      console.log(USAGE);
      process.exit(0);
    } else if (arg === "--dry-run") {
      options.dryRun = true;
    } else if (arg === "--sitemap") {
      options.sitemap = true;
    } else if (arg === "--file") {
      const value = argv[i + 1];
      if (!value || value.startsWith("--")) {
        throw new UsageError("--file requires a path argument.");
      }
      options.files.push(value);
      i += 1;
    } else if (arg.startsWith("--file=")) {
      const value = arg.slice("--file=".length);
      if (!value) throw new UsageError("--file requires a path argument.");
      options.files.push(value);
    } else if (arg.startsWith("-")) {
      throw new UsageError(`Unknown option: ${arg}\n\n${USAGE}`);
    } else {
      options.urls.push(arg);
    }
  }

  if (!options.urls.length && !options.files.length && !options.sitemap) {
    throw new UsageError(
      "No URLs given. Pass URLs as arguments, use --file <path>, " +
        "or explicitly pass --sitemap to submit the whole sitemap.\n\n" +
        USAGE,
    );
  }
  return options;
}

/** Find and validate public/<key>.txt; returns { key, keyLocation }. */
function loadKey() {
  let entries;
  try {
    entries = readdirSync(PUBLIC_DIR);
  } catch (error) {
    throw new UsageError(`Cannot read ${PUBLIC_DIR}: ${error.message}`);
  }

  const keyFiles = entries.filter((name) => KEY_FILE_PATTERN.test(name));
  if (keyFiles.length === 0) {
    throw new UsageError(
      `No IndexNow key file found in public/. Expected public/<key>.txt ` +
        `where <key> is 32 lowercase hex characters. See docs/indexnow.md.`,
    );
  }
  if (keyFiles.length > 1) {
    throw new UsageError(
      `Multiple IndexNow key files in public/ (${keyFiles.join(", ")}); ` +
        `keep exactly one so the submitted key is unambiguous.`,
    );
  }

  const [fileName] = keyFiles;
  const key = KEY_FILE_PATTERN.exec(fileName)[1];
  const contents = readFileSync(join(PUBLIC_DIR, fileName), "utf8").trim();
  if (contents !== key) {
    throw new UsageError(
      `public/${fileName} must contain exactly its filename stem ` +
        `("${key}"), but contains "${contents}".`,
    );
  }
  return { key, keyLocation: `${ORIGIN}/${fileName}` };
}

function readUrlsFromFile(path) {
  let text;
  try {
    text = readFileSync(path, "utf8");
  } catch (error) {
    throw new UsageError(`Cannot read --file ${path}: ${error.message}`);
  }
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line !== "" && !line.startsWith("#"));
}

function decodeXmlEntities(text) {
  return text
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) =>
      String.fromCodePoint(parseInt(code, 16)),
    )
    .replace(/&amp;/g, "&"); // Last, so &amp;lt; stays literal "&lt;".
}

function extractSitemapLocs(xml) {
  const locs = [];
  for (const match of xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)) {
    locs.push(decodeXmlEntities(match[1].trim()));
  }
  return locs;
}

async function fetchText(url, description) {
  let response;
  try {
    response = await fetch(url, {
      headers: { accept: "application/xml, text/xml, */*" },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
  } catch (error) {
    throw new SubmissionError(
      `Failed to fetch ${description} (${url}): ${error.message}`,
    );
  }
  if (!response.ok) {
    throw new SubmissionError(
      `Failed to fetch ${description} (${url}): HTTP ${response.status} ${response.statusText}`,
    );
  }
  return response.text();
}

/**
 * Fetch the sitemap and return its page URLs. If it is a sitemap index,
 * follow the child sitemaps it lists (same host only, capped, no cycles).
 */
async function fetchSitemapUrls() {
  const pageUrls = [];
  const queue = [SITEMAP_URL];
  const visited = new Set();

  while (queue.length > 0) {
    const sitemapUrl = queue.shift();
    if (visited.has(sitemapUrl)) continue;
    if (visited.size >= MAX_SITEMAP_FILES) {
      throw new SubmissionError(
        `Sitemap index lists more than ${MAX_SITEMAP_FILES} sitemap files; ` +
          `refusing to follow further.`,
      );
    }
    visited.add(sitemapUrl);

    const xml = await fetchText(sitemapUrl, "sitemap");
    const locs = extractSitemapLocs(xml);
    if (locs.length === 0) {
      throw new SubmissionError(
        `No <loc> entries found in ${sitemapUrl}; is it a valid sitemap?`,
      );
    }
    if (/<sitemapindex[\s>]/i.test(xml)) {
      queue.push(...locs);
    } else {
      pageUrls.push(...locs);
    }
  }
  return pageUrls;
}

/** Validate one URL and return its normalized form. */
function validateUrl(raw) {
  let url;
  try {
    url = new URL(raw);
  } catch {
    throw new UsageError(
      `Invalid URL: "${raw}". Expected an absolute URL like ${ORIGIN}/es/`,
    );
  }
  if (url.protocol !== "https:") {
    throw new UsageError(`URL must use https: "${raw}"`);
  }
  if (url.hostname !== HOST) {
    throw new UsageError(
      `URL does not belong to ${HOST}: "${raw}". ` +
        `IndexNow rejects batches containing other hosts.`,
    );
  }
  if (url.username || url.password) {
    throw new UsageError(`URL must not contain credentials: "${raw}"`);
  }
  if (url.port !== "") {
    throw new UsageError(`URL must not contain a non-default port: "${raw}"`);
  }
  if (url.hash !== "") {
    throw new UsageError(
      `URL must not contain a fragment (#...): "${raw}". ` +
        `Submit the page URL without the fragment.`,
    );
  }
  return url.href;
}

function chunk(items, size) {
  const chunks = [];
  for (let i = 0; i < items.length; i += size) {
    chunks.push(items.slice(i, i + size));
  }
  return chunks;
}

const HTTP_HINTS = {
  400: "bad request — the payload was malformed",
  403: "key not valid — check the key file is deployed at keyLocation and its contents match the key",
  422: "URLs do not belong to the host, or the key does not match the schema",
  429: "too many requests — slow down and do not resubmit unchanged URLs repeatedly",
};

async function submitBatch(payload, batchLabel) {
  let response;
  try {
    response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
  } catch (error) {
    throw new SubmissionError(
      `Failed to POST ${batchLabel} to ${ENDPOINT}: ${error.message}`,
    );
  }

  // 200 = received; 202 = received, key validation still pending. Both are
  // success per the IndexNow protocol; neither guarantees indexing.
  if (response.status === 200 || response.status === 202) {
    const note =
      response.status === 202 ? " (key validation pending)" : "";
    console.log(
      `Submitted ${payload.urlList.length} URL(s) ${batchLabel}: ` +
        `HTTP ${response.status}${note}.`,
    );
    return;
  }

  const body = (await response.text().catch(() => "")).trim().slice(0, 500);
  const hint = HTTP_HINTS[response.status];
  throw new SubmissionError(
    `IndexNow rejected ${batchLabel}: HTTP ${response.status} ` +
      `${response.statusText}${hint ? ` — ${hint}` : ""}` +
      `${body ? `\nResponse body: ${body}` : ""}`,
  );
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const { key, keyLocation } = loadKey();

  const rawUrls = [...options.urls];
  for (const file of options.files) {
    rawUrls.push(...readUrlsFromFile(file));
  }
  if (options.sitemap) {
    console.error(
      `Fetching ${SITEMAP_URL} (--sitemap: submitting every URL in it).`,
    );
    rawUrls.push(...(await fetchSitemapUrls()));
  }

  // Validate everything before sending anything, so a bad URL cannot leave
  // a half-submitted set behind. Dedupe, preserving first-seen order.
  const urls = [...new Set(rawUrls.map(validateUrl))];
  if (urls.length === 0) {
    throw new UsageError("No URLs to submit after reading the given sources.");
  }

  const batches = chunk(urls, MAX_URLS_PER_BATCH);
  const payloads = batches.map((urlList) => ({
    host: HOST,
    key,
    keyLocation,
    urlList,
  }));

  if (options.dryRun) {
    for (const payload of payloads) {
      console.log(JSON.stringify(payload, null, 2));
    }
    console.error(
      `Dry run: ${urls.length} URL(s) in ${payloads.length} batch(es); ` +
        `nothing was sent.`,
    );
    return;
  }

  for (const [index, payload] of payloads.entries()) {
    const label =
      payloads.length > 1 ? `(batch ${index + 1}/${payloads.length})` : "";
    await submitBatch(payload, label);
  }
  console.log(
    `Done: ${urls.length} URL(s) submitted to IndexNow for ${HOST}. ` +
      `Submission is a crawl hint, not an indexing guarantee.`,
  );
}

main().catch((error) => {
  if (error instanceof UsageError) {
    console.error(`Error: ${error.message}`);
    process.exit(2);
  }
  if (error instanceof SubmissionError) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
  console.error(`Error: ${error.stack ?? error.message ?? error}`);
  process.exit(1);
});
