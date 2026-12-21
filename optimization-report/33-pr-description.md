# PR title

SEO rounds 1–2 + canonical block-count fix + IndexNow

# PR body (paste as-is)

## Summary

Three rounds of SEO work driven by the 2026-12-21 GSC export
(2026-09-20..12-19: 331 clicks / 18,195 impressions; Spanish is the top
locale, English head term `circle generator` 726 impressions at position
9.79 with 0 clicks, 255/442 pages indexed) plus a correctness fix found
while auditing competitor tables. Full reports:
`optimization-report/28-next-round-audit.md`,
`29-data-led-round.md`, `30-growth-strategy.md`,
`32-block-count-audit.md`.

### Round 1 — audit fixes
- de/fr/pt/ru blog guides had **zero** links to hub/size pages; each now
  links hub + representative size + related guide (existing dictionary
  strings, no invented translation).
- Localized circle-sizes guides described a chart with no `<table>`;
  added semantic table with exact counts linking to localized size pages.
- zh pages: `<html lang>` now matches hreflang `zh-CN`; BlogPosting
  `inLanguage` aligned; localized breadcrumb root no longer English "Home".

### Round 2 — data-led
- EN home title → `Minecraft Circle Generator — Free Pixel Blueprints`
  (exact head phrase first); ES home title reordered to top query;
  FR home description leads with `Cercle Minecraft`; RU untouched
  (CTR already healthy).
- ES/FR size-page title templates switched to local query word order;
  /circle/15/, /circle/21/, /es/circle/15/ (205 impressions, 0 clicks)
  individually improved.
- French home guide section + 7 contextual size links (FR home sat at
  position 24.15), plus `rond Minecraft` synonym coverage.
  **French copy is simple factual French — flagged for native review.**
- Hub anchor `Circle` → `Minecraft Circle`; size buttons `15` →
  `15x15 Circle` (localized), strengthening the 179
  discovered-not-indexed pages.

### Block-count fix (correctness)
Competitor tables consistently publish d=21 filled 349 and
d=101 outline/filled 284/8,021; we published 333 and 316/7,957.
Audit (`32-block-count-audit.md`) found two engine definition bugs:
filled disc used radius (d-1)/2 (one block too narrow), and the outline
distance band thickens diagonally at large diameters. Adopted the
standard chart convention — cell filled when its center is inside a
circle of the stated diameter, outline is the one-block edge of that
disc — across circle/oval/ring/annulus/chart/torus/ellipsoid. Even
diameters are now exactly d blocks wide. All hardcoded counts in
content, 11 locale dictionaries and outreach docs updated; convention
stated on-page; canonical counts locked in tests.

### IndexNow
Key file in `public/`, `scripts/indexnow-submit.mjs`
(`npm run indexnow -- --dry-run <urls>`), docs in `docs/indexnow.md`.
Submit only changed URLs after deploy; Bing/Yandex/Naver, not Google.

## Tests
- `npm test` 118/118 (incl. performance budgets)
- `npm run build` OK, 442 markdown mirrors
- `npm run test:content` pass (444 pages), `test:p1` pass (OG 442/442,
  no duplicate titles/descriptions), `audit:hubs` 66 hubs avg 2,568 chars
- `tsc --noEmit` clean; lint 0 errors / 37 pre-existing warnings

## Please review
1. Title changes (table in report 29) — read naturally, no stuffing.
2. French guide copy — native review before or shortly after merge.
3. Block-count convention change — shape counts everywhere shift to the
   standard chart values; sphere/dome totals change accordingly.

## After merge
- **Freeze titles for 3–4 weeks** to measure CTR/position movement;
  no title churn inside the window.
- Regenerate `public/shape-pngs/*.webp` (`npm run build && npm run
  render-pngs`) and commit — screenshots still show the old outline at
  large diameters; binaries could not ride in this PR.
- Submit changed URLs via IndexNow; Bing/Yandex webmaster setup and
  other owner actions are listed in `optimization-report/31-user-actions.md`.
