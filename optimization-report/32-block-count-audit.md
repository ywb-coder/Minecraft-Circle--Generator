# 32 Block-Count Audit & Fix (2026-12-21)

## Verdict

The competitors were right and we were wrong — not a typo, a definition
bug in the geometry engine, in two places:

1. **Filled disc too small.** `filledCircle` used radius `(d-1)/2` with
   row half-width `round(sqrt(r^2-y^2))`, i.e. it rasterized a circle one
   block narrower than the stated diameter. Diameter 21 filled came out
   333 instead of 349; diameter 101 filled 7,957 instead of 8,021.
2. **Outline too thick at large diameters.** `outlineCircle` took every
   cell whose center distance fell in the band `[r-0.5, r+0.5)`. At small
   diameters that coincides with the true one-block edge (d=15: 40,
   d=21: 56 — both correct), but the band thickens diagonally as d grows:
   d=33 gave 112 (correct 92), d=51 gave 168 (144), d=101 gave 316 (284).
   The outline was also not a subset of the filled disc, which is
   internally inconsistent.

The same band/rounding definitions affected oval, ring thickness,
annulus, chart, torus slices, and ellipsoid equator layers (one block
short). Even diameters were also wrong: filled d=50 produced 51 rows,
outline produced a 49-wide ring.

## Correct convention (adopted)

The industry-standard Minecraft circle-chart convention, verified against
multiple independent published tables on 2026-12-21 (Manamil, GridPea,
MCCircle, mgame.gg, BlockShapeGenerator, TechCalcu — all publish
d=21: 56/349 and d=101: 284/8,021):

- Diameter = width in blocks, exactly, for odd and even sizes.
- A cell is **filled** when its center lies inside a circle of that
  diameter (center distance <= d/2).
- The **outline** is the one-block edge of that disc (filled cells with a
  4-neighbor outside).
- Ring/annulus = disc minus inner disc; chart = disc minus center column;
  oval/ellipsoid/torus use the same center-inside rule per axis/slice.

Independent recomputation (reference implementation, not the repo code)
reproduces the published table exactly: 5:12/21, 9:24/69, 15:40/177,
21:56/349, 31:84/749, 33:92/861, 41:112/1313, 51:144/2053,
101:284/8021. These are now locked in as test assertions
(`geometry.test.ts`, "canonical chart counts"), plus outline⊂filled and
even-diameter exact-width tests.

## What changed

- `src/lib/shapes/circle.ts` rewritten on per-row disc intervals
  (outline/ring stay O(d + output); performance budgets still pass).
- `oval.ts`, `torus.ts`, `ellipsoid.ts` aligned to the same convention.
- Every hardcoded count in site content updated: EN/ES blog tables and
  prose, tower guides, Spanish/French home guides, all 11 locale FAQ
  dictionaries, localized blog content, outreach docs
  (community-content-kit, listing-submission-kit, devto-article).
  Sphere/dome totals changed too (sphere 15: 482→450, dome 15: 261→245,
  sphere 21: 986→898).
- Counting convention stated on-page (circle sizes guide table note +
  shape definition text) so the numbers are defensible and citable.
- `scripts/check-content-facts.mjs` expectations updated; its banned
  phrase "570 blocks" now requires a leading space so the legitimate
  "5,570 blocks" (sphere 51) is not a false positive.

## Verification

- `npm test`: 118/118 (was 107; +11 canonical-count tests).
- `npm run build`: success, 442 markdown mirrors.
- `npm run test:content`: pass (444 HTML pages).
- `npm run test:p1`: pass, OG 442/442, no duplicate titles/descriptions.
- `audit:hubs`: 66 hubs, avg 2,568 chars. `tsc --noEmit` clean.
  Lint 0 errors / 37 pre-existing warnings.

## Known follow-up

`public/shape-pngs/*.webp` are screenshots of the old outline; large
diameters will look one step thicker than the corrected blueprint until
regenerated with `npm run render-pngs` after a build. The images are
binary and cannot ride in the PR snapshot push, so regeneration +
commit is a post-merge step (see 31-user-actions.md).
