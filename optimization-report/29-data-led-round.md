# 29 Data-Led Optimization Round 2 (2026-12-21)

Branch: `seo/next-round-20261221` (local only, not pushed, no PR)
Data: GSC export 2026-09-20..12-19 (`pixelcircle-data/2026-12-21/`,
performance + coverage zips, analyzed by script) + GA4 screen data
(Organic Search 539 sessions 59.93% engaged; AI Assistant 38, 71%;
Singapore = invalid traffic, ignored).
Skills applied (installed in `~/workspace/custom-skills/`):
seo-title-optimization (SERP-as-brief, primary query front, 40–55 chars,
before/after table), on-page (structural over cosmetic; title/H1/lead
alignment), internal-linking (traffic-to-money routing, descriptive
anchors), programmatic-seo (template-level unique value), site-architecture
(hub-and-spoke), seo-audit, ai-seo, seo-hreflang, schema, product-marketing
(positioning: free tool, no sign-up, Java+Bedrock).

## Data summary (script-verified from export)

- 3 months: 331 clicks / 18,195 impressions / CTR 1.82%.
- Locale pages: en 96 clicks/6,931 impr, es 92/6,222, ru 71/2,045,
  fr 5/753, de 6/552. Spanish is the growth engine; French/German lag.
- Indexed 255/442; discovered-not-indexed 179.

## Changes

### R1. Homepage SERP copy (seo-title-optimization, product-marketing)
| Page | Before | After | Evidence |
|---|---|---|---|
| `/` | Minecraft Circle Generator: Free Block Blueprints | Minecraft Circle Generator — Free Pixel Blueprints | "circle generator" 726 impr pos 9.79 0 clicks; "pixel circle" family 165+ impr. Exact phrase stays first, H1 already aligned, desc now front-loads "Free Minecraft circle generator" + no sign-up |
| `/es/` | Generador de Círculos Minecraft — Planos Gratis en PNG | Generador de Círculos Minecraft — Planos PNG Gratis | Top query "generador de circulos minecraft" 1,429 impr/26 clicks; /es/ top page 90 clicks. Query word order, benefit before truncation |
| `/fr/` | desc: "Créez un plan de cercle Minecraft précis…" | desc: "Cercle Minecraft : générez un plan précis bloc par bloc…" | "cercle minecraft" 213 impr pos 5.35 CTR 0.47%; exact phrase now leads description. Title unchanged (already aligned) |
| `/ru/` | — | unchanged | CTR 3.14% healthiest home; do not churn what works (on-page: skip cosmetic edits) |

### R2. Size-page titles (seo-title-optimization, programmatic-seo)
Template word order for es/fr size pages now matches query order
("circulo minecraft", "cercle minecraft"):
- es: `Minecraft {dimensions} {shape} — Plano PNG…` →
  `{shape} Minecraft {dimensions} — Plano PNG de {blocks} bloques`
- fr: `Minecraft {dimensions} {shape} — {blocks} blocs` →
  `{shape} Minecraft {dimensions} — {blocks} blocs`

Overrides for the highest-impression low-CTR size pages:
| Page | Before | After | Evidence |
|---|---|---|---|
| `/circle/15/` | Minecraft 15x15 Circle Blueprint — 40 Blocks PNG | Minecraft 15x15 Circle Blueprint — 40 Blocks, Free PNG | 1,049 impr CTR 1.05% pos 7.03 |
| `/circle/21/` | Minecraft 21x21 Circle Blueprint: 56 Block Ring | Minecraft 21x21 Circle Blueprint — 56 Blocks, Free PNG (+desc) | 967 impr CTR 0.93% pos 7.83 |
| `/es/circle/15/` | Minecraft 15x15 Círculo — Plano PNG de 40 bloques | Círculo Minecraft 15x15 — Plano de 40 bloques | 205 impr pos 6.57, 0 clicks |

All 442 built titles verified unique, max 60 chars, 0 duplicate groups
(test:p1). English template unchanged (already query-aligned).

### R3. French home depth + links (on-page, internal-linking, ai-seo)
New `FrenchGuide` section on `/fr/` mirroring the proven SpanishGuide:
query-aligned H2 "Comment faire un cercle parfait dans Minecraft",
factual odd/even diameter guidance with exact block counts (15→40,
21→56, 33→112), link to fr circle guide, and 7 contextual size links
(circle 15/21/33/41/101, sphere 15, dome 15). Simple factual French —
**flagged for native review** before merge.

### R4. Anchor diversification (internal-linking, site-architecture)
Homepage hub nav anchors: "Circle / all sizes" → "Minecraft Circle /
all sizes" (all locales, dictionary shape names). Size buttons:
bare "15" → "15x15 Circle" (localized shape name). Routes homepage
authority to hub/size pages with descriptive anchors instead of numbers;
supports the 179 discovered-not-indexed pages via stronger hub signals.
Round 1 already added guide→hub/size links for de/fr/pt/ru.

## Not done / pending
- Native review: FrenchGuide copy; de/fr/pt/ru guide prose parity.
- German home pos 37.55, queries pos 42–49: needs German content depth
  decision (native review), not title churn.
- FAQ/llms: no further investment (per research).
- Sitemap lastmod uniform; per-page source still undecided.
- Measure: compare CTR/position for changed URLs after 2–4 weeks in GSC
  export; do not judge on <7 days.

## Tests
- `npm test`: 107/107. `npm run build`: success, 442 markdown mirrors.
- `test:content`: pass (444 HTML). `test:p1`: 0 duplicate title/desc
  groups, OG 442/442, errors []. `audit:hubs`: 66 hubs avg 2,569 chars.
- `tsc --noEmit`: clean. Built-HTML check: key titles as tabled above,
  fr home links to 7 size pages + hubs, max title length 60.
