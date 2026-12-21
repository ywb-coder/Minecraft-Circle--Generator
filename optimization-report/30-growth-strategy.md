# 30 PixelCircle Growth Strategy — Beyond Code (2026-12-21)

Branch: `seo/next-round-20261221` (local only, not pushed)
Method: installed skills applied explicitly — seo-audit (incl.
references/rankings-push.md: striking distance 8–20, weak CTR 1–5,
diagnose vs top 3, smallest change, wait 3–4 weeks), ai-seo (citations vs
recommendations, multilingual AEO), programmatic-seo, internal-linking
(traffic-to-money routing), site-architecture, seo-title-optimization,
on-page, seo-hreflang, schema, product-marketing (.agents/product-marketing.md
read). Data: GSC export 2026-09-20..12-19 analyzed by script + GA4 screen
data. Web research 2026-12-21 for competitors and white-hat link targets;
sources cited inline. Facts / inferences / unverified separated in §10.

White-hat only: no link buying, PBNs, spam comments, fake reviews, cloaking,
undisclosed paid placement, or self-promotion that violates community rules.

## 1. Executive diagnosis

The site is not losing on technical SEO. Audits (28/29) verified: hreflang
full mesh, canonicals, unique titles ≤60 chars, 1,946 JSON-LD blocks 0
errors, max click depth 3, 0 orphans, SSR content, OG 442/442. It is losing
on three things code alone cannot fix:

1. **Authority / third-party presence.** Head terms sit at striking distance
   (circle generator pos 9.79, 726 impr, 0 clicks; generador de circulos
   minecraft pos 7.14) while 2026-vintage competitors with schematic exports
   and tool-suite internal linking occupy the top. Per rankings-push: when
   on-page is aligned and two rounds move nothing, the limit is authority —
   the fix is links and presence, not rewrites.
2. **Product export gap.** .schem/.litematic/.mcstructure/.mcfunction and
   print/PDF are now table stakes among ranking competitors; PixelCircle
   offers PNG/SVG/CSV/JSON//setblock only. This is both a ranking-intent gap
   (searchers want importable files) and the main reason communities and
   creators would link to competitors instead.
3. **Indexation ceiling.** 255/442 indexed; 179 discovered-not-indexed.
   Google knows the pages and declines to index them — a value/authority
   signal, addressed by internal-link strengthening (done in rounds 1–2),
   external links to hubs, and not expanding URL count.

What is already strong and must be defended: Spanish (92 clicks, /es/ top
page 90 clicks), Russian (71 clicks, CTR 3.47% locale), 11 locales (most of
any competitor found), 319 per-size pages (unique), exact block counts,
442 markdown mirrors (no competitor found with per-page mirrors), AI
Assistant 38 sessions at 71% engaged.

**⚠️ Verify first — block-count definition discrepancy.** Site content says
diameter-21 filled = 333 and diameter-101 outline/filled = 316/7,957
(blog pages, en/es). Six competitors consistently publish 349 and
284/8,021. If this is an algorithm-definition difference, state the
definition on-page; if it is wrong, it is a trust defect that outranks every
SEO action. Owner: Muse (audit vs ShapeFacts + competitor definitions),
before any outreach that invites scrutiny.

## 2. Data snapshot (script-verified, 2026-09-20..12-19)

- 331 clicks / 18,195 impressions / CTR 1.82%.
- Locale pages: en 96 clicks/6,931 impr, es 92/6,222, ru 71/2,045,
  pt 24/832, pl 12/586, it 11/311, tr 8/458, de 6/552, fr 5/753, zh 5/193,
  id 1/48. Ukraine is a top-10 country (23 clicks) with no uk locale —
  served by ru/en today.
- Page types: homes 211 clicks/11,979 impr; size pages 109/5,617;
  hubs 5/145; blog 5/1,051 (CTR 0.48% — guides attract impressions, not
  clicks; their job is routing to tool pages, fixed in round 1).
- Shapes: circle 98 clicks/5,416 impr; sphere 7/144; oval 5/81; dome 2/56.
  Sphere/dome demand exists but pages earn little — intent-page weakness.
- Striking distance (pos 4–20, impr ≥30): generador de circulos minecraft
  7.14/1,429; circle generator 9.79/726/0 clicks; circulos minecraft
  9.14/683; creador de circulos 8.87/311; cercle minecraft 5.35/213
  CTR 0.47% (weak-CTR bucket); generador variants 6.46–8.77; круг
  майнкрафт 9.4/120; 15x15/21-block size queries pos ~7.
- GA4 90d: Organic Search 539 sessions 59.93% engaged; AI Assistant 38,
  71.05%, 1m55s; Direct inflated by Singapore invalid traffic (500 users,
  ~0 engaged) — exclude from all decisions.

## 3. Competitor table (web-verified 2026-12-21; search-index order, not
personalized Google SERP — treat as head-tier, not exact ranks)

| Competitor | Exports | Languages | Edge over PixelCircle | PixelCircle edge |
|---|---|---|---|---|
| MCBuildKit (2026-10 domain) | .litematic/.schem/.mcfunction/.mcstructure+PNG charts | EN | 4-format export, dome variants, intent pages | 11 locales, per-size pages |
| MCCircle | PNG/PDF/.litematic/.schem/.mcstructure | EN | F3 coords, NE step list, vs pages, PDF | locales, size matrix |
| GridPea | .schem/.litematic/PNG/print PDF | EN | print, ghost layer | locales, shapes |
| Manamil (ES #1) | PNG/SVG/print/CSV/.mcfunction/WorldEdit cmd | EN/ES | ES content depth, share links, shulker math | more locales/shapes |
| mgame.gg (ES/FR head) | grid+counts (no export seen) | EN/ES/FR | guide-site matrix internal links | exports, per-size pages |
| ArnisWeb (ES) | .litematic/.schem/.mcstructure/world .zip | EN/ES | export depth | locales |
| ZAP-Hosting / Godlike | PNG//fill; PNG/.schem | multi/EN tool | host-company authority, 39-tool matrix | tool depth, locales |
| OnlinePixelArt (FR head) | PDF all layers//fill/.mcfunction | EN/FR | "rond" synonym, 3–32 chart templates | locales, shapes |
| Mcgic | PNG/SVG/JSON/.schem | EN | single-page completeness, 24 shapes | locales, per-size pages |
| CartoVoxel | .mcfunction/JSON (no .schem) | 6 | paid map product funnel | locales, exports |
| Plotz / Donat | none / PNG·SVG | EN | 14-yr domains, book citations, 582 comments | everything functional |

Old guard (Plotz/Donat/Godlike/CartoVoxel) absent from top-5 of all six
queries checked; head tier is 2026 sites. Inference: SERP is in flux,
content depth + export completeness outweigh domain age right now — a
window for PixelCircle, and a warning that ES head tier will keep moving.

## 4. Prioritized roadmap

### Next 2 weeks (mostly Muse, yang approves outreach identity)
| # | Action | Skill basis | Effort | Impact |
|---|---|---|---|---|
| 1 | Merge rounds 1–2 branch (PR review), then freeze title edits 3–4 wks | rankings-push | S | unlocks measurement |
| 2 | Block-count definition audit + on-page definition note if needed | seo-audit/ai-seo fact consistency | S | trust |
| 3 | Bing Webmaster via GSC import + sitemap; Yandex Webmaster + sitemap (RU is #3 locale) | seo-audit technical | S | RU/Bing discovery |
| 4 | IndexNow: key file in public/, submit changed URLs on deploy only | seo-audit technical | S | Bing/Yandex freshness |
| 5 | LUMT list edit + 3 GitHub awesome-list PRs + MC.Hira.im PR | internal-linking (external) | S | first real backlinks |
| 6 | Minecraft Wiki Creating shapes: talk-page proposal with disclosure | ai-seo presence | M | highest-relevance link |
| 7 | Pinterest business account, claim domain, programmatic size pins EN/ES/FR → size pages | programmatic-seo | M | referral + image search |
| 8 | SaaSHub submit, Uneed free queue (50-day), Product Hunt schedule | product-marketing | S–M | directory presence |
| 9 | GEO sampling round 1: 29 prompts × 3 repeats × 4 platforms, log CSV | ai-seo prompt portfolio | M | baseline citation rate |

### 1–2 months
| # | Action | Effort | Impact |
|---|---|---|---|
| 10 | .schem + .litematic export (then .mcfunction, .mcstructure) | L | closes #1 product gap; linkable |
| 11 | Print/PDF all-layers blueprint (EN/ES/FR first) | M | intent + classroom/Pinterest |
| 12 | Sphere/dome/oval/chart intent-page depth: row tables, thin/thick/filled counts, use-case sizes (no new URL types beyond existing hubs; chart page only if hub cannot serve) | M | sphere/dome queries |
| 13 | ES defense: es hub depth vs Manamil (Java/Bedrock command tabs, share link, shulker math) | M | protects #1 growth engine |
| 14 | FR: "rond" synonym coverage + 3–32 chart templates; native review of FrenchGuide + fr guides | M | fr 5 clicks → head tier |
| 15 | Community presence: r/Minecraftbuilds build posts, Minecraft.fr guide, ES Discord builds, Planet Minecraft project | M | referral + consensus |
| 16 | ES/EN YouTube mid-tier creator outreach with pre-made blueprint packs | M | description links |
| 17 | Embed widget (blueprint PNG/iframe + attribution) + embed landing section | M | scalable natural links |
| 18 | Materials-list export + layer permalink; measure copy/export events | S–M | retention, shareability |

### Quarter
| # | Action | Effort | Impact |
|---|---|---|---|
| 19 | Datapack companion (in-game circle marker) → CurseForge/Modrinth listing linking back | L | platform presence |
| 20 | Pi Day printable worksheet + teacher-blog outreach | M | education authority links |
| 21 | Digital PR: publish own usage stats (most-generated sizes) if data is real; pitch tool blogs/directory roundups (itechguides/thegeeksclub already list this category) | M | earned mentions |
| 22 | DE decision: native-review investment vs accept long tail; uk locale test only if ru data supports | M | locale ROI |
| 23 | Diameter cap 512, progress persistence, share-state polish | M | parity |
| 24 | Comparison page done honestly (leader first, PixelCircle where it wins: locales/per-size) — only after export parity | M | citation framing |

## 5. Backlink targets (white-hat, concrete)

Top tier (do first): Minecraft Wiki Tutorials/Creating_shapes talk-page
proposal (page already links Donat/Plotz/pixelcircles.com);
minecraft.wiki/w/User:Queizen/lumt (explicitly invites edits);
github.com/LiteDevelopers/awesome-minecraft (open-source required — repo
qualifies); github.com/bs-community/awesome-minecraft (Web Utilities);
github.com/hsinghhira/mc.hira.im (Building and Design Aids);
Pinterest size-pin matrix; Minecraft.fr forum/Discord; ES Discord
(MINECRAFT ESPAÑOL) build sharing; r/Minecraftbuilds build posts;
Planet Minecraft project post; SaaSHub; Uneed; Product Hunt.

Rules verified: Planet Minecraft and Minecraft Forum ban tool-promo posts
(signature/profile links allowed; build-first content is the compliant
path); r/Minecraft self-promo needs modmail approval; CurseForge/Modrinth
accept only game-content projects (hence datapack route); Common Sense
Education paused reviews Jan 2026 — do not submit; AlternativeTo likely
rejects simple tools — skip paid priority. Competitor tool suites
(ZAP/MineBuildr/MC-Craft/gionui68 list) are not directories; do not pitch
them as such.

### Outreach template EN (Wiki/directory/creator, adapt per target)
Subject: Free 11-language Minecraft circle/shape generator — resource suggestion
Hi [name], I maintain PixelCircle (pixelcircle.online), a free,
no-sign-up Minecraft blueprint generator (circle/oval/sphere/dome/torus/
ellipsoid, exact block counts, layer plans, PNG/SVG/CSV/JSON exports,
11 languages including Spanish/Russian/French). Your [page/list] already
links similar tools; the multilingual and per-size pages may help readers
who build in other languages. Happy to fix anything inaccurate — no
reciprocal link expected. Thanks for maintaining the resource. — [name]

### Outreach template ES (creator/community)
Asunto: Generador gratuito de círculos Minecraft en español — por si te sirve
Hola [nombre], mantengo PixelCircle (pixelcircle.online/es/), una
herramienta gratuita y sin registro para generar círculos, esferas y
cúpulas de Minecraft con conteo exacto de bloques, planos por capas y
descarga PNG. Si encaja en tu caja de herramientas para tus tutoriales,
puedo prepararte los planos de tu próxima construcción circular. Sin
compromiso y sin pedir nada a cambio. ¡Gracias por tus tutoriales!

Rules for all outreach: disclose ownership, one follow-up max, never pay
for undisclosed placement, never ask for exact-match anchor text.

## 6. Content plan (seo-audit rankings-push + programmatic-seo)
- Striking-distance first: ES generador cluster (4 query variants, pos
  6.5–9.1) → /es/ + es circle hub depth and internal anchors; en circle
  generator → homepage (title changed round 2; now links/authority, not
  more title churn); cercle minecraft weak CTR → fr title/desc done, next
  is rond coverage + chart asset.
- Size-query pages already rank (15x15 pos 6.8, 21-block pos 7.42):
  strengthen size-page tables (row runs, stacks/shulkers, use cases) via
  template, not per-page handwriting.
- Blog CTR 0.48%: guides are routing assets; measure guide→tool clicks,
  not guide clicks. Add how-many-blocks Q&A blocks with exact counts
  (ai-seo extractable blocks) in en/es first.
- No new thin URL batches. Chart/how-to intent served by hubs unless data
  shows hub cannot rank for it.

## 7. Product / linkable assets (product-marketing + ai-seo presence)
Priority: .schem/.litematic export > print/PDF > embed widget > materials
export/layer permalink > datapack companion > usage-stats report.
Each asset ships with: landing section explaining it, schema where valid,
markdown mirror, and one community post showing a real build made with it.
Open-source repo is an asset: README with screenshots, live-demo link,
topics, and DEV technical posts (one exists) feed awesome-list acceptance.

## 8. GEO / AI visibility (ai-seo)
AI Assistant 38 sessions/71% engaged proves retrieval; recommendation rung
needs third-party consensus (forums, directories, video, wiki) — same work
as §5, not more llms.txt. Keep citable blocks: exact counts in tables,
definition-first answers, consistent entity facts across locales.
Sampling: 29 fixed prompts (en/es/ru/fr native wording, not translated
word-for-word), 3 repeats, ChatGPT/Gemini/Perplexity/Copilot, monthly;
log mention/citation/recommendation + framing + cited sources; classify
citation mix before choosing channels. Report rates with n and date.

## 9. Measurement without API (export cadence + gates)
- Every 2 weeks: GSC performance+coverage export (same 3-month window),
  GA4 screen/export channel+landing+country; store dated under
  pixelcircle-data/. Bing/Yandex webmaster check monthly once set up.
- Track: striking-distance query set positions/CTR, indexed count,
  locale clicks, guide→tool routing, export/copy events, AI Assistant
  sessions, GEO sample rates, referring domains from GSC links report.
- Gates: 2 weeks = indexation movement only, no title verdicts;
  4 weeks = title/CTR verdict on round-2 URLs, keep or revert;
  8 weeks = authority verdict: if striking-distance positions unchanged
  despite links shipped, escalate product/export and outreach, stop
  on-page churn (rankings-push stop rule).

## 10. Facts / inferences / unverified
Facts: GSC/GA4 numbers above; audit results 28/29; competitor features and
directory/community rules as cited from live pages 2026-12-21; IndexNow
participants (Bing/Yandex/Naver/Seznam/Yep, not Google); Yandex RU share
~71% per one cited source.
Inferences: SERP flux window; fr weakness = rond word-face + missing chart
asset; en zero-click = generic-intent mix + weak click reason; outreach
acceptance probabilities; Pinterest click volume.
Unverified: exact Google ranks by country/device; competitor backlink
counts (no credible free source); YouTube mention volume; block-count
definition discrepancy root cause (audit pending); VK/Telegram group
activity/rules.

## 11. What not to do
Buy links or "guest post" packages; PBNs; comment/forum spam; fake reviews
or ratings schema; self-ranked "best generator" listicle before export
parity; mass thin pages for unverified long-tail; llms.txt/FAQ-schema
investment; title churn inside the 3–4 week measurement window; ads before
checking competitor no-ad experience; submitting unchanged URLs repeatedly
to IndexNow; adding uk/de content without native review.
