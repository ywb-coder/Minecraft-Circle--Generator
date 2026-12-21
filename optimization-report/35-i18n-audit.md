# 35 — i18n / Language Audit (2026-12-22)

Scope: all 11 locales (en, de, es, fr, pt, tr, it, ru, pl, id, zh) — dictionary
completeness, untranslated leakage, placeholders, hard-coded numbers vs engine,
hreflang/lang/og:locale, localized title/meta, blog/guide coverage and
machine-translation errors.

## Verdict table

| Locale | Dictionary | Blog/guides | Verdict |
|---|---|---|---|
| en | source, 206 leaf keys | 6 guides | OK |
| de | complete | 6 posts | Fixed: gender agreement around `{shape}`, rowCounts, nav.about, dome/sphere facts in blog |
| es | complete | 6 posts (own slugs) + home guide | Good; fixed guide diameter wording, rowCounts |
| fr | complete | 6 posts + home guide | Cleanest MT; fixed sphère gender, rowCounts, dome/sphere facts |
| pt | complete | 6 posts | Fixed gender, rowCounts, meia-esfera, dome/sphere facts; native review still advised (gender of "oval", pixel calques) |
| tr | complete | none (falls back to en blog) | Weakest dictionary; fixed builder mode, torus term, coliseum gibberish, discrete/odd mistranslations |
| it | complete | none | Fixed gender, rowCounts, meta title English leak |
| ru | complete | 6 posts | Fixed `{shape}` case government, definition hardcoded "circle", 530 блоков, dome/sphere facts |
| pl | complete | none | Fixed `{shape}` case government, rowCounts |
| id | complete | none | Fixed breadcrumb literal translation, footer leak, register, rowCounts |
| zh | complete | none | Strongest; torus term 圆环 → 圆环体 |

Blog coverage: en/es/de/fr/pt/ru publish 6 guides each (42 pages, hreflang
cluster of 7 incl. x-default). tr/it/pl/id/zh have no blog; footer/hub links
fall back to the English blog and are excluded from blog hreflang — correct
behaviour, not a bug. Adding blogs for those locales is a content decision.

## Checks that passed before fixes

- Dictionary key parity: 203/203 leaf keys in every locale, no missing/extra,
  no empty strings. Identical-to-English strings are cognates/brands only
  (Generator, Oval, Torus, Zoom, Blog, FAQ, Privacy…).
- Placeholders: only one mismatch — ru `perSize.definition` hardcoded
  "Круг" (circle) for every shape and dropped `{shape}`. Fixed.
- Hard-coded numbers: circle outline 15:40, 21:56, 31:84, 33:92, 41:112,
  101:284 and filled 21:349, 33:861, 101:8,021 verified against engine in
  dictionaries, blog content and es/fr home guides. Sphere/dome 15 counts are
  interpolated from the engine (530/285), not hard-coded.
- Titles: 442 built pages, all titles unique, none over 60 chars; localized
  home meta titles 45–59 chars (zh 18), descriptions 128–156 chars.
- `<html lang>` correct on all 442 pages (zh → zh-CN); og:locale correct
  (pt → pt_BR, matching dominant Brazilian traffic).
- hreflang: 396 pages carry the full 12-entry cluster (11 locales +
  x-default), 42 blog pages carry 7, 6 en-only trust/404 pages carry none.
  Fully reciprocal, self-referencing everywhere.

## Bugs found and fixed

1. **Blog factual errors, all 4 MT locales (de/fr/pt/ru)**: dome described as
   the *lower* half of a sphere with rings widening upward (backwards — dome
   is the upper half, widest ring at base); sphere slices said to narrow to a
   *single block* at the poles (engine produces a small filled cap disc).
   Also "thick wall (1–6 blocks)" reworded to wall thickness 1–6.
2. **ru definition** hardcoded circle for all shapes (see above).
3. **`{shape}` gender/case agreement**: de/fr/pt/it templates used masculine
   articles (Ein/Un/Um) that break for feminine shapes (Kugel, sphère,
   esfera, sfera…); ru/pl inserted nominative shape names after prepositions
   requiring genitive/instrumental. Rephrased article-free / apposition
   (`фигура «{shape}»`, `kształt „{shape}"`) so every shape reads correctly.
4. **`tool.rowCounts`** meant "number of rows" instead of "blocks per row"
   in de/fr/pt/it/ru/pl/id (es/tr aligned too).
5. **English aria-labels** leaked on every localized page (Language,
   Breadcrumb, isometric preview). Added localized `a11y` dictionary keys
   and wired LanguageLinks, shape hub/page breadcrumbs and IsoPreview.
6. **tr mistranslations**: builder mode collided with generator
   (Oluşturucu modu → İnşa modu), torus "Halka" (flat ring) → Torus,
   coliseum gibberish "koltuk amfi" → kolezyum, discrete → ayrık,
   "odd diameter" restored, "21 blokluk" suffix.
7. **Small confident fixes**: de nav.about "Über" → "Über uns"; id breadcrumb
   "Remah roti" (bread crumbs, food) → "Jalur navigasi", footer leak,
   informal register; it/id meta title "Blueprint" → Schemi/Cetak Biru;
   consent "accept analytics" wording fr/pt/it; ru 530 блока → блоков,
   base ≠ основание; pt meia-esfera; de Rundhäuser/majestätischer;
   es/fr home guide "outline of 15 blocks" → "diameter 15".
8. **Regression test** `src/lib/i18n/dictionaries.test.ts`: locks key parity,
   placeholder parity and non-empty strings across all 11 locales.

## Flagged for native review (not rewritten)

- pt: gender of "oval" as noun, "grade/círculo pixel" calques.
- de blog: imperative/compound style density; fr blog: minor fragments.
- ru/pl stacks pluralisation for 1–4 (hedged forms already used in summaries).
- zh: mixed half/full-width punctuation (cosmetic).
- Ellipse guide use-cases (21×9 for doors) read orientation-ambiguous in MT
  locales; verify against English intent before rewriting.
- de `tool.chart` "Diagramm" vs table wording in other locales.

## Verification

- `npm test`, `npx tsc --noEmit`, `npm run build`, `npm run test:content`,
  `npm run test:p1` — see PR for results.
