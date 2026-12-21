# 34 Full Algorithm Audit (2026-12-22)

Follow-up to report 32 (circle filled/outline bugs). Every shape × style
was checked against independent reference implementations (cell-center
convention) and published competitor tables.

## Verdict table

| Shape / feature | Verdict | Evidence |
|---|---|---|
| Circle filled/outline/chart | Correct | Exact cell-set match vs reference, d=1..130 + 200/255/256/511/512; canonical counts unchanged |
| Oval filled/outline/chart | Correct | Exact match all w,h in 3..64 + extremes (512x3, 3x512, 511x7…); extreme aspect (4x512) footprint height 496 — cell centers genuinely fall outside the ellipse; definition, not bug |
| Ring wall thickness | **Fixed** | Was disc-minus-smaller-disc (radial band): d=101 "1-block" wall = 316 vs outline 284. Now erosion layers: t1=284, t2=564 at d=101 |
| Annulus (inner diameter) | **Fixed** | innerD=1 returned the outline (56) instead of disc-minus-center (348 at d=21); innerD=0 now filled. Disc-minus-disc kept (inner diameter is explicit) |
| Oval thickness | **Fixed** | UI slider existed but engine ignored it (always outline). Now erosion wall: 41x21 t1=92, t2=176 |
| Sphere | **Fixed** | Was stacked outline rings: shell not closed, single-block caps, even d gave d+1 layers and d+1 width (d=20 → 21 wide, 810 blocks). Now closed voxel shell (solid cells with a 6-neighbor outside): d=21 hollow 1,082 / solid 4,945, d=31 2,382, d=41 4,242 — exact match with published tables; even d exact (d=20: 20 layers, 968) |
| Dome | **Fixed** | Same stacked-ring issue; d=21 was 477, now upper half of sphere shell = 569 (published), height ceil(d/2), base ring at equator |
| Ellipsoid | **Fixed** | Was stacked scaled ovals, even depth gave dp+1 layers, single-block poles. Now closed shell, layers = depth, equator = oval outline; 21x21x11 = 754 (published) |
| Torus | **Fixed** | Was filled annulus slices (solid tube interior), even tube gave tube+1 layers with a band ring, tube ≥ outer gave 0 blocks. Now closed shell, height = tube: 21x7 hollow 724 / solid 1,696, 31x9 1,564 (published). Tube clamped below outer diameter in UI/engine |
| Arc | **Fixed** | Even diameters measured angles from (0,0) instead of the (-0.5,-0.5) center: quarter counts 16/17/18/17 at d=24, now 16/16/16/16. Start/span normalization hardened |
| Filled style (sphere/dome) | **Fixed** | Style selector shown but ignored. Filled now returns solid slices (d=21 sphere 4,945); also wired for ellipsoid/torus |
| Exports PNG/SVG | **Fixed** | `Math.min(...points)` spread overflowed the stack at filled d=512 (205,892 points). Bounds now loop-based |
| Preview images | **Fixed** | Torus preview mirrored the old band top ring; now mirrors shell top layer. Sphere/dome/ellipsoid equator previews verified equal to shell equator/base |

## Method

- Independent brute-force voxel-shell reference compared cell-for-cell
  against the engine for sphere (d=5..51 incl. even), dome subset +
  layer counts, ellipsoid (6 sizes), torus (7 sizes): all exact.
- Invariants: layer counts = stated size both parities, top/bottom
  symmetry, monotonic totals, outline ⊆ filled, equator = outline.
- Competitor cross-check (2026-12-22): hollow sphere 21 = 1,082 and
  solid 4,945 (three independent generators), dome 21 = 569, ellipsoid
  21x21x11 = 754, torus 21x7 = 724/1,696 and 31x9 = 1,564/4,516 — all
  reproduced exactly. One competitor publishes torus 21x7 hollow = 700
  under a different wall rule; ours follows the 6-neighbor shell rule
  and says so on-page.
- Hard-coded counts synced: sphere guide, dome guide, tower guide,
  circle-sizes blog (898 → 1,082), shape definitions, content-fact
  checker (sphere/15 530, dome/15 285, torus/21/4 456 depth 4,
  ellipsoid/15/11/7 278).

## Also in this PR

Yandex verification meta tag in root metadata
(`yandex-verification: 1d1cf1d346fb3e1b`), verified in built HTML.

## Verification

- `npm test`: 126/126 (incl. new audit invariants + canonical shell counts; perf budgets pass)
- `npm run build`: success, 442 markdown mirrors, yandex meta present
- `npm run test:content`: pass (444 pages) · `test:p1`: pass, OG 442/442
- `tsc --noEmit` clean · lint 0 errors / 37 pre-existing warnings
