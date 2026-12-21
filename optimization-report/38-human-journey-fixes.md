# Human-journey browser test fixes

Branch `fix/human-journey`, merged to main (no PR per owner rule).

| ID | Verdict | Fix |
|---|---|---|
| D1 | Missing feedback | Download PNG/SVG/CSV/JSON now shows localized "Downloaded {file}" toast (auto-dismiss). Export generation already unit-tested. |
| D2 | Intended definition, unclear UI | Chart = filled disc minus center column reference gap (d21: 331 vs filled 349, center cells only top/middle/bottom). Added localized chart note in tool; regression test locks counts. |
| D3 | Layout bug | Zoom now scales frame width inside scroll container instead of CSS transform cropping; row-count gutter widened. |
| D4 | Scale UX | Size sliders with wide ranges use log mapping, so 256/512 sits near the middle by design and small sizes stay adjustable. |
| D5 | Conflicting controls | Inner cutout and outline thickness are alternatives: changing one resets the other; localized note added. |
| D6 | Toast lifecycle | Toast timer cleared/reset, auto-dismiss 2.5s, cleared on shape switch. |
| D7 | Copy/preset mismatch | Quick sizes now odd: 15/21/33/65/101/255. Static 33x33 example labeled "Example" with localized alt. |
| D8 | Definition | Ellipsoid blueprint showed a cap layer (width 19 for W25). Layered shapes now start at equator layer (full width 25) and count line labels layer + equator. Regression test. |
| D9 | Missing legend + ignored param | Arc legend added (bright = selected, faint = full-circle reference); arc thickness now implemented in engine + control shown for arc. |
| D10 | No feedback | All-layers toggle button with total, aria-pressed, per-layer count list. |
| D11 | Misleading hero | Size-page blueprint now renders equator layer, caption labels equator + total blocks. Layer thumbnails keep aspect. |
| D12 | Discoverability/params | Arc added to homepage shape links in all locales (tool button already existed in all dictionaries); language switch preserves query params. |
| D13 | i18n gaps | FAQ filled counts added to all non-en locales; ru 92/284 блока grammar; zh full-width punctuation; homepage alt localized; mobile Preview label de-duplicated to Blueprint; shape buttons full-width grid. Zoom is a cognate in de/es/fr/pt/id/it (kept). Native-review flags remain for fr/pl/id/tr comparison copy from report 35. |
| D14 | Misleading table/copy | Row span now lists each contiguous run (e.g. "-4–-1, 1–4"); stack(s)/minute(s) pluralized; build-time estimate 240→60 blocks/min. |
| D15 | Content inconsistency | Diameter copy aligned to actual generator max 512 (size pages remain odd 5–255); sphere guide gained Related Guides; blog thumbnails object-contain; privacy consent copy made conditional (no banner/CMP currently, GA on by default with browser opt-out stated; personalised ads only after future CMP consent). |
| D16 | Aspect distortion | Blueprint frame align-start + width scaling keeps cells square; layer mini SVGs h-auto/max-w-full. |
| Nav | Responsive | Header shows Generator + Guides at all widths (home + SEO shell); shape links uniform grid; axis label gutters widened. |

Verification: tests (incl. new human-journey regressions), tsc, lint 0 errors, build, test:content, test:p1.
