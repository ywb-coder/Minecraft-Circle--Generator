# 39 — Residual defect fixes (2026-12-22)

Three residual defects from the human-journey retest, fixed on branch
`fix/residual-39`, merged to main (no PR), deployed, IndexNow submitted.

## A. Blueprint grid stretched / clipped / labels misaligned

Repro: narrow viewport, `?t=circle&d=33&s=filled` (also d25 arc).

Root cause: grids up to 2048 cells used a DOM layout — `aspect-square`
cells beside separate flex label columns. The label column's minimum
height (one 10px text line per row) can exceed the grid's width-derived
height in a narrow panel, so labels distributed over a taller box than
the cells, row counts sat beside blank space, and bottom rows fell
outside the inner scroll area; cells rendered non-square.

Fix: `BlueprintGrid` now renders one SVG coordinate system at every
size (previously only >2048 cells). Cells are square by construction,
coord/row-count labels are glued to their rows, the wrapper scrolls
when zoomed past the panel, and width is
`min(zoom%, natural px)` so default zoom fits narrow panels without
upscaling small grids. Labels thin out (every nth row/column) when
cells are too small for one label each. Interactive builder cells,
highlight, placed markers and arc context are preserved as SVG shapes.

Geometry check: d25 cell 17 (425px), d33 cell 13 (429px), d101 cell 4,
d512 cell 1 — aspect locked by viewBox at all diameters/zooms.

## B. Plural errors and missing spaces

`/circle/21/` read "1 stacks of 64", "about 1 minutes" in summary,
materials table, how-to intro and FAQ (incl. JSON-LD); other locales
had hack forms ("pila/e", "stos(y)", "стак(а)", "Minute(n)").

Fix: per-size templates in all 11 dictionaries now use
`{stacksLabel}` / `{timeLabel}` placeholders; `stacksLabel()` /
`minutesLabel()` in `src/lib/i18n/format.ts` pick the noun form via
`Intl.PluralRules` (en 1 stack/2 stacks, ru 1 стак/2 стака/5 стаков,
pl 1 stos/3 stosy/5 stosów, invariant id/tr/zh, ...). Wired into both
shape-page and shape-hub vars. "56blocks" / "©2026CircleGen" spacing
made explicit via string interpolation in shape-page, CircleTool and
SiteFooter.

Verified in built output: `/circle/21/` contains
"1 stack of 64 and about 1 minute", "© 2026 CircleGen", "56 blocks";
no "1 stacks"/"1 minutes" anywhere in `out/` (21 minutes etc. aside).

## C. Deep link thickness + inner cutout not normalized

`?t=circle&d=25&s=outline&tk=3&in=6` applied both (460 blocks) while
the controls are mutually exclusive. `normalizeToolState()` in
tool-state.ts now runs on URL load and after merging saved state:
active inner cutout wins, thickness falls back to 1 — same as touching
the inner slider in the UI.

## Verification

- `npm test`: 167/167 (6 new in `src/lib/residual-39.test.ts`:
  plural labels en/ru/pl, all-locale template rendering with no
  leftover placeholders or hack forms, deep-link normalization).
- `tsc --noEmit` clean; lint 0 errors (38 pre-existing warnings).
- `npm run build` success, 442 markdown mirrors.
- `test:content` pass (444 pages); `test:p1` pass, OG 442/442,
  0 duplicate titles/descriptions.
- Narrow-viewport logic verified by geometry (above); no local
  Chromium available for a pixel-level screenshot in this environment.
