# 03 SEO Audit

审计日期：2026-12-09  
范围：444 个构建 HTML 页面、442 个 sitemap URL、线上首页与关键模板  
数据来源：静态 HTML 扫描、线上 curl、Playwright、Lighthouse、仓库内 GSC/GA 归档、用户提供的 GA4/Search Console 导出、2026-12-09 SERP 探针

## 1. 总体结论

技术 SEO 基础明显好于内容 SEO 和数据一致性。

已通过：

- 初始 HTML 包含正文、title、description、canonical、hreflang 和 JSON-LD。
- 442 / 442 个 sitemap URL 线上返回 200。
- sitemap 无重复 `<loc>`。
- 全部可索引页面 canonical 自指，无 canonical 指向 301。
- 438 个带 hreflang 的页面互指完整，构建检查 0 个 reciprocal 问题。
- 5,046 个 HTML hreflang 目标全部存在于构建产物。
- HTTP、www、无尾斜杠都能跳转到 HTTPS 裸域规范 URL。
- 404 返回真实 404。
- 图片 alt 缺失数：0。
- 线上 Lighthouse 移动端 SEO 分数：1.00。
- 线上 Lighthouse 移动端 Accessibility 和 Best Practices：1.00。

主要问题：

1. 数据错误会直接污染搜索结果和 AI 答案。
2. 中心页全部是孤岛。
3. FAQPage 大规模缺少可见 FAQ。
4. 程序化标题和描述仍有明显模板和维度错误。
5. `llms.txt` 对外链接和产品事实不一致。

## 2. 最严重的问题

### SEO-01 P0: Oval、Ellipsoid、Torus 的维度标题错误或缺失

证据：

- `/oval/15/7/` 的 title 和 H1 是 `Minecraft 15x15 Oval...`，真实尺寸是 `15×7`。
- `/ellipsoid/15/11/7/` 的 description 写成 `15x15 Ellipsoid`。
- `/torus/21/4/` 的 title 和 H1 是 `Minecraft 21x21 Torus...`，没有显示管径 4。

源码：

- `src/app/_seo/shape-page.tsx` 使用 `dict.perSize.title`，模板是 `{d}x{d}`。
- Oval 路径把 `d` 设成 width，导致 height 丢失。
- Ellipsoid title 使用专用模板，但 description 仍使用宽高并列模板中的 `{d}x{d}`。
- Torus 没有独立 title 模板。

影响：

- 44 个 Oval 页面、22 个 Ellipsoid 页面和 22 个 Torus 页面错失精确长尾意图。
- 用户搜索 `21x9 oval` 时，页面标题显示 `21x21`。
- 这是明显的事实错误，会降低点击和 AI 引用可信度。

修复方向：

- 用一个 `ShapeDimensions` 类型生成 title、description、H1、WebPage、Dataset 和 OG。
- Oval 使用 `w×h`，Torus 使用 `outer×tube`，Ellipsoid 使用 `w×h×depth`。

### SEO-02 P0: 4 个本地化博客存在错误块数

证据：

- 代码中的 15 直径 Sphere 实际是 482 blocks、15 layers。
- 代码中的 15 直径 Dome 实际是 261 blocks、8 layers。
- `src/lib/blog-content.ts` 的 de、fr、pt、ru 文章写成 Sphere 1,143、Dome 570。
- 至少 12 个本地化文章页受影响：
  - 4 个 circle-size 文章
  - 4 个 sphere 文章
  - 4 个 dome 文章

影响：

- 用户按错误数字准备材料。
- 页面宣称“与生成器一致”，但实际不一致。
- E-E-A-T 和 AI 引用可信度受损。

修复方向：

- 删除硬编码块数，从 `generateShape()` 生成内容变量。
- 增加静态检查，禁止博客正文出现未经计算验证的 block count。

### SEO-03 P0: `llms.txt` 含 404 链接和错误覆盖声明

证据：

- `/llms.txt` 与 `/llms-full.txt` 链接 `/torus/41/8/` 和 `/ellipsoid/25/17/11/`。
- 这两个 URL 线上返回 404，也不在 442 条 sitemap 中。
- 文本声称“ships a pre-rendered blueprint page for every size from 5 to 256 blocks”。
- 当前实际只有 29 条 allowlist 尺寸路径，每种语言共 319 个尺寸页。

影响：

- AI 引擎会读到不存在的 URL。
- AI 会复述错误产品能力，后续纠正成本高。

修复方向：

- 所有 AI 事实与 sitemap、allowlist、generator 共用同一数据源。
- 把声明改为“29 个精选尺寸路径，覆盖 319 个多语言尺寸页”。
- 给严格链接检查增加 `llms.txt`、`llms-full.txt`。

### SEO-04 P1: 66 个中心页没有任何内部入链

证据：

- 全站 444 页 HTML 图扫描：68 个页面零入链。
- 其中 66 个是 6 种形状 × 11 语言的 `/circle/`、`/sphere/`、`/dome/`、`/oval/`、`/torus/`、`/ellipsoid/`。
- 首页只链接具体尺寸页，不链接中心页。
- 尺寸页链接其他尺寸，但不链接自己的中心页。

影响：

- 中心页只能依赖 sitemap 被发现。
- 页面权重和点击深度都差。
- 形状 hub-and-spoke 结构实际不存在。

修复方向：

- 首页增加 6 个形状入口。
- 每个尺寸页 breadcrumb 指向 shape hub。
- 每个 hub 回链首页和博客指南。
- 每个形状的博客指南回链 hub。

### SEO-05 P1: 319 个尺寸页有 FAQPage，但 FAQ 不可见

证据：

- 全站有 366 个 FAQPage。
- 其中 319 个是尺寸页。
- 尺寸页 FAQ 问题只存在于 JSON-LD，页面上没有对应的 FAQ 文本。
- 另有 `/es/blog/como-hacer-circulos-minecraft/` 的 6 个 FAQ 中有 3 个问题未以可见文本出现。

影响：

- 违反“结构化数据必须匹配可见内容”的原则。
- 不会带来 Google FAQ 富媒体，反而增加政策风险。
- AI 提取时可能引用用户看不到的答案。

修复方向：

- 要么在尺寸模板增加可见 FAQ，要么删除该页 FAQPage。
- FAQ answer 应直接、独立、与页面实际数字一致。

### SEO-06 P1: 程序化页面质量分层不均

证据：

- 66 个中心页可见正文只有 52 到 93 个词。
- 每个语言中的 6 个中心页共用同一 description。
- de、fr、pt、ru 的 24 个博客文章中有 14 个正文不足 250 个词，另有 3 个博客索引页也低于该阈值。
- 英文和西班牙语博客正文大多 1,300 个词以上。

判断：

- 中心页的尺寸表有实用价值，不应直接删除。
- 但当前文本不足以支撑“每个都是独立搜索意图”的假设。
- 本地化博客应视为未审核素材，不是成熟内容资产。

### SEO-07 P1: Title 和 Description 的系统性问题

构建扫描：

- 69 个 title 超过 60 字符。
- 25 个 title 超过 65 字符。
- 10 个重复 title 组，共涉及 20 页。
- 66 个中心页按语言重复 description。
- 258 个 description 少于 120 字符。
- 只有 2 个页面缺 title 和 description，均为 noindex 404。

典型问题：

- `/blog/minecraft-circle-guide/` title 为 81 字符。
- 多语言博客 title 普遍 62 到 78 字符。
- 多组 Oval title 重复同一错误维度。

### SEO-08 P1: Open Graph 元数据不完整

构建扫描：

- 444 / 444 页缺 `og:url`。
- 387 页缺 `og:type`，包括全部 319 个尺寸页和全部 66 个中心页。
- 68 页缺 `og:image`，包括 66 个中心页和 2 个 404。
- Twitter title、description、image、card 除 404 外基本完整。

影响：

- 分享预览的规范 URL、页面类型和中心页图片可能不稳定。
- 对排名不是首要因素，但对传播和品牌信号有直接影响。

修复方向：

- 从 canonical helper 同步生成 `og:url`。
- 每个模板显式声明 `og:type`。
- Hub 模板补 `og:image`。

### SEO-09 P1: 永久链接按钮会生成 404

证据：

- 交互工具使用 `hasStaticPage` 判断是否显示“永久链接”。
- 该判断仍使用完整 `OVAL_PAIRS`、`isTorusCombo()`、`isEllipsoidCombo()` 和任意奇数 circle/sphere/dome。
- 当前静态路由只生成 29 个 allowlist 路径。
- 线上实测 `/torus/41/8/`、`/ellipsoid/25/17/11/`、`/circle/13/` 均为 404。

影响：

- 用户会复制一个打不开的链接。
- 页面把“永久”与 404 绑定，直接损伤信任。

修复方向：

- `hasStaticPage` 必须调用 `isIndexableShapePath()`。
- 或改为复制首页 query-string 工具链接，不承诺静态 URL。

### SEO-10 P1: 最新 GA4 / Search Console 联表显示明显 CTR 和流量质量问题

用户提供的 GA4 导出窗口是 2026-11-09 至 2026-12-06。

| 指标 | 值 |
|---|---:|
| Active users | 569 |
| New users | 565 |
| Sessions | 684 |
| Events | 4,289 |
| 用户平均互动时长 | 32.12 s |

渠道结构：

| 渠道 | Sessions | Engaged rate | Avg engagement |
|---|---:|---:|---:|
| Direct | 497 | 8.65% | 7.2 s |
| Organic Search | 176 | 51.14% | 68.8 s |
| AI Assistant | 6 | 100% | 415.8 s |

流量异常：

- Singapore: 365 active users，0 engaged sessions，0 平均互动。
- Direct: 497 sessions，但只有 8.65% engaged。
- 这些数据不能直接当成有效自然用户或市场份额。

Search Console 页级联表：

- 90 个 landing-page 行，合计 62 clicks / 3,909 impressions。
- `/ru/`：13 clicks / 360 impressions，平均排名 11.17。
- `/es/`：11 clicks / 384 impressions，平均排名 22.97。
- `/`：7 clicks / 984 impressions，平均排名 12.28。
- `/circle/33/`：4 clicks / 233 impressions，平均排名 7.17。
- `/circle/41/`：4 clicks / 116 impressions，平均排名 7.04。
- `/fr/circle/33/`：3 clicks / 164 impressions，平均排名 **2.44**。

查询级联表：

- 273 个可见 query 行，合计 11 clicks / 1,498 impressions。
- `circle generator`：0 clicks / 570 impressions，平均排名 8.69。
- `cercle minecraft`：0 clicks / 57 impressions，平均排名 1.40。
- `круг в майнкрафте сайт`：1 click / 17 impressions，平均排名 8.76。
- `21x21 circle minecraft`：0 clicks / 13 impressions，平均排名 6.23。
- `33 diameter circle minecraft`：0 clicks / 11 impressions，平均排名 6.45。

判断：

- 法语和尺寸长尾有进入前 10 的页面，但 CTR 极低，说明 title/description 和搜索意图不匹配。
- `circle generator` 是当前最大可见曝光词，但 0 click 和平均 8.69 位，说明 head term 摘要没有竞争力。
- 查询级与 landing 级总量不一致，符合 GA4 Search Console 集成存在隐私阈值和归因差异的特征，不能混用两个分母。

仓库最后一次 GSC 人工基线仍是 2026-11-26：

- 近 28 天：89 clicks、4,500 impressions、CTR 2.0%、average position 11.1。
- 近 3 个月：303 clicks、17,100 impressions、CTR 1.8%、average position 12.9。
- GSC 索引：74 页。

当前仍缺原始 GSC query/page 导出、Bing Webmaster 和 CrUX 字段数据，不能据此宣称最新索引量。

## 3. 已通过的 SEO 检查

| 检查 | 结果 |
|---|---|
| Raw HTML 可读性 | PASS |
| Canonical 自指 | PASS，0 mismatch |
| Canonical 目标 200 | PASS |
| Trailing slash | PASS，统一带 `/` |
| HTTP 到 HTTPS | PASS |
| www 到裸域 | PASS |
| Sitemap URL 状态 | PASS，442 / 442 = 200 |
| Sitemap 重复 URL | PASS，0 |
| hreflang 自指和互指 | PASS |
| 404 | PASS，真实 404 |
| noindex 误用 | PASS，仅两个 404 noindex |
| 图片 alt | PASS，0 missing |
| JSON-LD 语法 | PASS，1,814 块全部可解析 |
| 移动端横向溢出 | PASS |
| Lighthouse SEO | PASS，1.00 |

## 4. 修复顺序

1. 修正所有形状的维度模型和 block count，建立单一事实源。
2. 修复 `llms.txt`、永久链接和所有 404 链接。
3. 修复 FAQ 可见性或删除 FAQPage。
4. 连接中心页，消除 66 个孤岛。
5. 重写超过 60 字符和重复的 title，补中心页 description。
6. 补 OG URL、type 和 image。
7. 复核 de、fr、pt、ru 本地化内容。
8. 把 GA4 Search Console 联表纳入每周复盘，并从原始 GSC/Bing 导出补齐索引与 query 数据。
