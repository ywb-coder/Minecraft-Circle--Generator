# 36 — Real-browser test fixes + exhaustive sweep (2026-12-22)

Branch `fix/browser-test-fixes`, merged to main by Muse (no PR, per owner instruction).

## Browser-test failures fixed

1. **Arc blueprint empty** — grid size was derived from the points' bounding
   box (13×13 for a d25 quadrant) while coordinates stayed in the diameter
   frame (x 0..12), so every arc cell fell outside the rendered grid.
   Grid now spans the full shape footprint (`shape.width × shape.height`).
   Context outline diameter is clamped to arc limits too.
2. **Row counts misaligned (even sizes)** — row label used
   `floor(sizeH/2) - row`, one too high for even heights: d20 chart started
   at 0 and dropped the bottom row (sum 310 vs 316). Extracted
   `src/lib/grid.ts` (`gridTopY`/`gridRowY`/`gridLeftX`); SVG mode also had
   points drawn vertically flipped vs labels — fixed. Layer mini-previews
   flipped the same way — fixed.
3. **Size-page title wrong count** — `/circle/33/` and `/fr/circle/33/`
   metadata overrides said 112 blocks (the d41 value); d33 outline is 92.
   Fixed both; regression test checks every mapped override count against
   the engine.
4. **Diameter input editing** — typing "21" over a selection clamped the
   intermediate "2" to the minimum 3, then appended "1" → 31. New
   `NumberInput`: draft text while focused, in-range values commit
   immediately, empty/below-min intermediates tolerated, clamp on
   blur/Enter. Applied to size, start-angle and world-coordinate fields.
5. **Sphere All layers / totals** — button only copied setblock commands
   with no visible feedback, and the preview showed only the layer count.
   Preview now shows `All layers: {total} blocks` next to the layer count,
   layer rows show per-layer counts, and the button label carries the
   total, e.g. `All layers (1082)` for d21 hollow sphere.
6. **Untranslated strings** — comparison section (heading, intro, table
   headers, yes/no, stronger-tools panel, brand note, capability matrix),
   45 block color names, footer trademark disclaimer, and the
   "Related guides" heading are now dictionary-driven in all 11 locales
   (guide link labels were already localized via blog titles). Also fixed
   a stale claim in the comparison copy ("caps circles at 256" → removed;
   circles go to 512). Block names use standard Minecraft localized names;
   fr stone/cobblestone, pl deepslate, id cobblestone and tr/pl/id/it
   comparison prose are flagged for native review.
7. **Layer order** — LayerStack paired reversed labels with unreversed
   graphics (first row showed layer 1's picture labeled N). Now top layer
   first (N→1) with correct pairing for sphere/dome/torus/ellipsoid alike.
8. **Pinterest domain verification** — `p:domain_verify` meta added via
   root metadata `verification.other`; present on all 442 pages + 404.
9. **Exports verified** — unit tests: SVG rect count/dimensions, CSV
   round-trip, JSON parse/meta, PNG canvas render (background + one rect
   per block) and download blob/anchor behavior with mocked DOM.

Also: 404 page had no title/description/verification meta (multiple root
layouts bypass) — now exports metadata with noindex. Added
`vitest.config.mts` so `@/` imports resolve in tests.

## Exhaustive sweep

- **Build output**: 446 HTML files = 442 content pages + 404 copies +
  Google verification file. All 442: unique title (≤70 chars) and meta
  description, canonical present, html lang, Pinterest meta, JSON-LD
  parses, hreflang targets exist, zero broken internal links/assets,
  no leaked placeholders/undefined in body text.
- **Sitemap**: 442 unique URLs, all targets exist. robots.txt,
  llms.txt, llms-full.txt, site.webmanifest present and valid.
- **Generator combinations** (`exhaustive.test.ts`): circle/oval/sphere/
  dome/arc/torus/ellipsoid × outline/chart/filled × odd/even/tiny/large
  sizes × thickness 1–6 × inner cutouts × arc starts/spans. Invariants:
  non-empty, no duplicate cells, every footprint inside the rendered
  grid, layer sums = totals, CSV/JSON/SVG serialize the same point set.
  Known totals locked: sphere d21 hollow 1,082 / filled 4,945.
- **Locales**: dictionary key/placeholder parity across 11 locales
  (existing test), rendered spot-checks fr homepage comparison +
  disclaimer, de size-page related-guides heading, fr/en d33 titles = 92.
- **Checks**: full test suite, tsc, lint (0 errors), build,
  test:content, test:p1 — all green (counts in commit message / report
  summary to owner).

## Remaining known limits

- Native review flagged in item 6; tr/it/pl/id/zh have no blog guides
  (related-guides section correctly absent there).
- 404 copies share one title/description by design; no canonical (noindex).
