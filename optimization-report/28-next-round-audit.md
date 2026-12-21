# 28 Next-Round SEO/GEO Audit (2026-12-21)

Branch: `seo/next-round-20261221` (local only, not pushed; PR after owner review)
Base: `main` @ 2003473 (2026-12-15 SEO/GEO fixes)
Method: full static build (`npm run build`, 442 indexable pages + 404s) audited
page-by-page from `out/` HTML + `sitemap.xml`, plus repo scripts
(`test:content`, `test:p1`, `audit:hubs`). Each finding cites the installed
skill whose checklist produced it: seo-hreflang (claude-seo), on-page +
seo-title-optimization + internal-linking (Illyism), programmatic-seo +
site-architecture + schema + ai-seo + seo-audit (marketingskills).
"Money pages" for internal-linking = shape hubs + size/tool pages.

## Fixes made (evidence-backed, low risk)

### F1. de/fr/pt/ru blog guides linked to zero tool pages — FIXED
- Skill: internal-linking (traffic-to-money routing; ≥1 money link in upper
  40%, 2–4 per post, descriptive anchors), on-page (internal links to hub).
- Evidence (before): all 24 localized guides (de/fr/pt/ru × 6) had 0 links to
  any hub or size page; en/es guides had 1–8. Their only internal links were
  chrome (home/about/blog index/language switcher).
- Fix: `src/app/(loc)/[locale]/blog/[slug]/page.tsx` now renders, right after
  the intro panel, a nav with 3 contextual links per guide: shape hub
  ("{shape} — {allSizes}"), one representative indexable size page
  ("15x15 {shape}" etc.), and a related guide (localized title as anchor).
  Anchors reuse existing dictionary strings; no new translations invented.
- After: every localized guide has 2 hub/size links at ~23% of page length
  (sizes guide: 15, see F2). Sitewide internal links 12,873 → 12,997,
  0 broken.

### F2. Localized circle-sizes guide had no size table — FIXED
- Skill: on-page (real HTML `<table>` in upper half), ai-seo (extractable
  data table), programmatic-seo (proprietary per-page data).
- Evidence (before): de/fr/pt/ru `minecraft-circle-sizes` described a size
  chart in prose but contained no `<table>` (en version has one).
- Fix: semantic table (caption, `th scope`) of the 13 indexable circle
  diameters with exact outline block counts from `getShapeFacts` (same source
  as size pages), each row linking to the localized size page. Headers reuse
  dictionary labels (`factDiameter`/`factBlocks`/`sizeGuide`).

### F3. `<html lang="zh">` disagreed with hreflang `zh-CN` — FIXED
- Skill: seo-hreflang (language code validation; signals must agree).
- Evidence (before): 36 zh pages emitted `lang="zh"` while hreflang said
  `zh-CN` and og:locale said `zh_CN`.
- Fix: locale layout now emits `HREFLANG_MAP[locale]` (`zh-CN`); all other
  locales unchanged. After: 0 html-lang mismatches across 442 pages.

### F4. BlogPosting schema language/breadcrumb inconsistency — FIXED
- Skill: schema (accuracy, match visible content), seo-hreflang.
- Evidence: `inLanguage` used the raw locale while every other schema block
  uses `HREFLANG_MAP`; breadcrumb root name was English "Home" on de/fr/pt/ru
  posts (only es was localized).
- Fix: `inLanguage: HREFLANG_MAP[locale]`; breadcrumb root name is the brand
  `SITE_NAME` (language-neutral, matches visible chrome).

## Audit results: passing (no action)

- **seo-hreflang**: 438/442 pages carry hreflang (4 en-only trust pages
  correctly have none — no alternates exist). Full-mesh reciprocity verified
  set-for-set on every page; self-reference = canonical everywhere; exactly
  one `x-default` (en) per set; all codes valid ISO 639-1 (+ `zh-CN`);
  HTTPS + trailing slash consistent. HTML tags and sitemap alternates agree
  (skill rates dual implementation "low" severity; both are generated from
  the same maps, so drift risk is minimal — keep).
- **seo-audit / on-page technical gate**: canonical self-referencing on
  442/442, no accidental noindex (robots meta index/follow sitewide),
  robots.txt allows Googlebot/Bingbot/OAI-SearchBot/PerplexityBot/ClaudeBot,
  SSR HTML contains H1/H2/tables, exactly one H1 per page, 0 broken internal
  links, 0 images missing alt (851 imgs), OG coverage 442/442 all fields.
- **seo-title-optimization**: titles unique (0 duplicate groups), max 60
  chars, 396/442 in 30–55; the 31 under 30 are zh/id size pages where the
  Latin-char heuristic does not apply. Descriptions unique, 406/442 in
  70–160 chars; 35 short ones are zh (CJK density, acceptable); 1 at 162
  (de circle guide, negligible). No title rewrites without fresh GSC data —
  see Pending.
- **programmatic-seo**: 319 size pages carry per-size proprietary data
  (block counts, row tables, materials); median visible text 4,427 chars,
  min 1,548 (zh oval — CJK). 66 hubs median 2,540 chars, all with table +
  6–7 H2s. Indexation allowlist (29 paths × 11 locales) is enforced in
  routes, sitemap and links from one source. No doorway/thin pattern found.
- **site-architecture / internal-linking**: max click depth 3, 0 unreached
  pages; hub indegree min 13, size min 12, blog min 6 (after F1). Breadcrumb
  schema on 421 pages.
- **schema**: 1,946 JSON-LD blocks, 0 parse errors. Types: FAQPage 432,
  WebPage 355, BreadcrumbList 421, SoftwareApplication/Dataset/ImageObject
  319 (size pages), ItemList 66 (hubs), BlogPosting 36, WebSite/
  WebApplication 11 (homes), Organization 12. No schema on blog indexes +
  trust pages (9) — low value, optional.
- **ai-seo**: extractable structure present (direct-answer home H2, tables,
  visible FAQ, markdown mirrors 442/442 with `rel=alternate`). Per research,
  no further llms.txt/FAQ-schema investment: FAQ rich results ended
  2026-05-07 and llms.txt has no proven citation gain. FAQPage on 432 pages
  is semantic-only now; removing it wholesale is a judgment call (visible
  FAQ stays either way) — left as-is this round.

## Pending: needs fresh GSC/GA4 data (export in flight) — do not guess

1. Title/description CTR experiments: 15 titles at 56–60 chars and the known
   low-CTR pages (home, /circle/33/, fr pages) should only change against
   post-2026-12-09/15 query data. `metadata-overrides.ts` already encodes
   evidence-based overrides for 5 URLs; extend only with new evidence.
2. Which hubs/sizes/locales earn impressions but no clicks → decides where
   hub content depth (Circle/Sphere/Dome first) and anchor-text diversification
   go. Current hub anchors are thin: only ~3 distinct anchors per en hub,
   dominated by chrome ("Circle", language-switcher "English"). F1 adds
   localized descriptive anchors; en/es blog anchors still vary little.
3. Sitemap `lastmod` is uniform 2026-12-15 for all 442 URLs. Honest per-page
   dates need a content-change source; bumping `CONTENT_UPDATED` on every
   edit would claim all pages changed. Decide with indexing data.
4. og:locale `pt_BR` vs generic `pt` hreflang: which Portuguese market the
   traffic actually is decides pt_BR vs pt_PT. Same question, smaller, for
   es_ES/en_US.

## Pending: needs native-language review

5. Content parity (seo-hreflang references/content-parity): de/fr/pt/ru
   guides are ~1,500–1,900 visible chars vs en guides up to ~9,100. They are
   machine-translated and unreviewed; expanding them without native review
   risks scaled-content quality issues. F1/F2 add structure/data, not prose.
6. zh hubs are the thinnest (1,131–1,584 chars, CJK-adjusted still lowest);
   tr/it/pl/id/zh have no blog at all (hreflang correctly excludes them).
   Whether to localize blog/trust pages there is a market decision, not a
   technical fix. Trust pages (about/contact/privacy/terms) are en-only and
   linked from every locale's footer.

## Minor / watch

- Font preload links are duplicated in `<head>` (3 fonts × 2). Only one
  source in code (`root-document.tsx`); duplication appears to come from
  Next head hoisting. Harmless but worth one check before optimizing.
- Lint: 0 errors, 37 warnings (pre-existing, mostly `no-img-element`).

## Tests run

- `npm test`: 107/107 passed (9 files).
- `npm run build`: success, 442 markdown mirrors regenerated.
- `npm run test:content`: passed (444 HTML, FAQ/metadata/schema clean).
- `npm run test:p1`: 442 audited, 12,997 internal links, 0 broken,
  0 duplicate title/description groups, OG 442/442.
- `npm run audit:hubs`: 66 hubs, avg 2,569 chars (min 1,131 zh/torus).
- `npx tsc --noEmit`: clean. `npm run lint`: 0 errors / 37 pre-existing warnings.
- Custom full-output audit (hreflang mesh, canonical, lang, titles, schema,
  link graph, depth, sitemap cross-check) before/after: F1–F4 verified in
  built HTML; no regressions.

## Suggested next PR scope (after GSC/GA4 export lands)

1. This branch as-is (F1–F4) — safe to merge after review.
2. Data-led title/meta round for high-impression/low-CTR URLs only.
3. Hub depth for the 2–3 hubs/locales the data supports, with native review
   for non-en prose; anchor diversification from blog guides.
4. Decide FAQPage retention and per-page sitemap lastmod source.
