# 12 P0 Fix Log

日期：2026-12-09  
分支：`seo-p0-fact-fixes`  
基线提交：`611ca41`  
范围：事实准确性、统一数据源、metadata、FAQ、`llms.txt` 与本地化博客一致性

## 1. 结果摘要

本轮已关闭第一轮审计中的五个 P0 数据问题：

| 问题 | 状态 |
|---|---|
| Oval、Ellipsoid、Torus 的 title、description、H1 维度错误 | 已修复 |
| de、fr、pt、ru 的 12 个博客页 Sphere 1,143 / Dome 570 错误 | 已修复 |
| `llms.txt` / `llms-full.txt` 的 404 链接和错误 every-size 声明 | 已修复 |
| 319 个尺寸页 FAQPage 与可见内容不一致 | 已修复 |
| 尺寸页的多套尺寸和 block count 事实源 | 已收敛到 `ShapeFacts` |

本轮没有新增 SEO 页面，没有扩大 URL 数量，也没有修改核心几何生成算法。

## 2. 统一事实源

新增：

- `src/lib/shape-facts.ts`
- `src/lib/shape-facts.test.ts`

设计：

1. `generateShape()` 继续作为几何和计数算法的唯一权威。
2. `getShapeFacts()` 只负责将算法结果转换为页面可用的统一事实。
3. `ShapeDimensions` 明确区分：
   - ground footprint 的 width 和 height；
   - 实际生成的 Z-layer depth；
   - Torus tube 参数；
   - 公开展示用的 dimensions 文本。
4. 分层形状明确区分：
   - `blockCount`：所有层的总方块数；
   - `firstLayerBlockCount`：第一层方块数；
   - `outlineBlockCount`：仅平面形状使用，分层形状为 `null`；
   - `layerCount` 和 `stackCount`。

## 3. 逐项修复

### P0-01 ShapeFacts 与 Dimensions

原问题：

- 页面 metadata 每次自行拼装 `d`、`w`、`h`、`dp`。
- Oval 被压成 `width x width`。
- Torus 丢失 tube 参数。
- Sphere/Dome 的“总方块数”和“第一层方块数”容易被混用。

修改文件：

- `src/lib/shape-facts.ts`
- `src/lib/shape-facts.test.ts`
- `src/app/_seo/shape-page.tsx`
- `src/app/_seo/shape-hub.tsx`

修改方案：

- 页面 metadata、H1、正文变量和 JSON-LD 都从同一个 `getShapeFacts()` 结果取值。
- 分层形状对外显示总方块数。
- Dataset 增加 dimensions、depth、first-layer count、total count 和 layer count。
- 分层形状不再声明含义模糊的 `outlineBlockCount`。

验证：

```text
Circle 15x15       depth=1   blocks=40
Oval 15x7          depth=1   blocks=42
Sphere 15x15       depth=15  blocks=482  firstLayer=1
Dome 15x15         depth=8   blocks=261  firstLayer=40
Torus 21x4         depth=5   blocks=848  firstLayer=56  tube=4
Ellipsoid 15x11x7  depth=7   blocks=184  firstLayer=1
```

结果：

- `npm test` 覆盖了 Sphere、Dome、Torus 的计数口径和尺寸差异。
- 构建后 Dataset 的变量值与生成算法一致。

### P0-02 Oval、Ellipsoid、Torus Metadata

原问题：

- Oval 标题和 H1 使用 `15x15`，真实宽度和高度是 `15x7`。
- Ellipsoid description 丢失三维尺寸。
- Torus 标题没有 tube 参数。

修改文件：

- `src/app/_seo/shape-page.tsx`
- `src/lib/i18n/dictionaries.ts`
- `src/lib/i18n/dictionaries/*.json`

修改方案：

- 删除独立的 `titleEllipsoid` 模板。
- 所有 locale 的 `perSize.title` 和 `perSize.desc` 统一使用 `{dimensions}`。
- Oval 输出 `w x h`。
- Torus 输出 `outer diameter x tube`。
- Ellipsoid 输出 `w x h x depth`。

验证：

- 319 个尺寸页的 title 和 H1 都包含 URL 对应维度。
- 319 个尺寸页的 description 存在且不超过 160 字符。
- 11 个 locale 没有继续使用旧的 `{d}x{d}` 模板。

### P0-03 本地化博客块数

原问题：

- de、fr、pt、ru 的 circle-size、sphere、dome 共 12 页写成：
  - Sphere 15 = 1,143 blocks；
  - Dome 15 = 570 blocks。

修改文件：

- `src/lib/blog-content.ts`

修改方案：

- 在模块加载时从 `getShapeFacts()` 派生：
  - `SPHERE_15_BLOCKS = 482`
  - `DOME_15_BLOCKS = 261`
- 保留 de、fr、pt、ru 各自的本地化句子，只把数字替换为统一变量的插值结果。
- 所有受影响语言同时更新正文和 FAQ。

验证：

- 构建后逐一检查 12 个 HTML 页面。
- 全部页面没有 `1143` 或 `570`。
- 相关页面包含 `482`、`261` 或二者。

### P0-04 `llms.txt` 与 `llms-full.txt`

原问题：

- 链接不存在的 `/torus/41/8/` 和 `/ellipsoid/25/17/11/`。
- 声称每个 5 到 256 的尺寸都有预渲染页面。
- 只用“CircleGen 是唯一工具”等不可验证最高级表述。

修改文件：

- `src/app/llms.txt/route.ts`
- `src/app/llms-full.txt/route.ts`
- `src/lib/seo.ts`
- `src/lib/geo-comparison.ts`

修改方案：

- 尺寸页 URL 从 `INDEXABLE_SHAPE_PATHS` 的派生列表生成。
- 使用真实 allowlist 示例 `/torus/21/4/` 和 `/ellipsoid/15/11/7/`。
- 明确区分：
  - 29 个可索引尺寸路径；
  - 11 个 locale，共 319 个多语言尺寸页；
  - 交互生成器支持更多尺寸，但不等于有独立可索引 URL。
- `llms-full.txt` 的尺寸数据仍可作为生成器事实表存在，但明确标注“不是可索引 URL 清单”。
- Shape 英文几何定义直接引用 `SHAPE_DEFINITIONS`。
- 删除无法验证券的“only tool”比较上下文，改为可核对的覆盖范围。

验证：

- `llms.txt` / `llms-full.txt` 共 51 个唯一内部 URL。
- 51 个 URL 都存在。
- 全站检查没有 `widen to the equator` 的旧 Dome 错误描述。

### P0-05 FAQ 与结构化数据

原问题：

- 319 个尺寸页包含 FAQPage JSON-LD，但页面没有可见 FAQ。
- 英文和西班牙语博客也有少量 schema-only FAQ。

修改文件：

- `src/app/_seo/shape-page.tsx`
- `src/app/(en)/blog/minecraft-circle-sizes/page.tsx`
- `src/app/(es)/es/blog/como-hacer-circulos-minecraft/page.tsx`

修改方案：

- 创建一个 `faqItems` 数组，同一数组同时渲染可见 FAQ 和生成 FAQPage JSON-LD。
- 尺寸页 FAQ 的答案使用统一 `ShapeFacts` 变量。
- 博客 FAQ 删除不可见外部承诺，改为页面内真实可见内容。

验证：

- 构建后 319 个尺寸页都有可见 FAQ。
- 全站 366 个 FAQPage 的 1,168 条问答都能在可见正文中匹配。

### P0-06 运行中发现的 Dome 几何描述错误

原问题：

- `llms-full.txt` 写“Dome 从地面变宽到赤道”。
- `domeLayers()` 实际从最宽基环开始，向上逐层收缩。

修改文件：

- `src/lib/shape-facts.ts`
- `src/app/llms-full.txt/route.ts`
- `scripts/check-content-facts.mjs`

修改方案：

- Dome 定义改为“带平底的半球，从最宽基环向上通过更小的环到 cap”。
- 两个 llms 文件都复用 `SHAPE_DEFINITIONS`。
- 内容门禁禁止旧短语 `widen to the equator` 回归。

### P0-07 E2E 与 sitemap 预期

原问题：

- `/sphere/33/` 不在 allowlist，但旧测试仍预期 200 noindex。
- llms 测试仍检查已经删除的错误尺寸。

修改文件：

- `scripts/e2e/05-seo-pages.js`
- `scripts/e2e/helpers.js`

修改方案：

- `/sphere/33/` 明确按静态导出实际行为断言 404。
- llms 断言改为 `21x4 Torus` 和 `15x11x7 Ellipsoid`。
- 仅对这一个有意的 404 响应做噪声过滤，不隐藏其他 404。

验证：

- 最终 Playwright E2E：260 / 260 通过。

## 4. 未在本轮修改

以下问题仍属于后续范围：

- 66 个形状中心页仍缺少入链。
- 工具的永久链接仍可能承诺未由静态 allowlist 提供 200 的尺寸 URL。
- 非尺寸页面和大部分非形状页面仍缺少完整 Open Graph 字段。
- de、fr、pt、ru 的翻译质量尚未经过母语者审核。
- Organization、WebSite、SoftwareApplication 的实体 `@id` 尚未统一。
- 更新时间、`dateModified`、sitemap `lastModified` 尚未按真实内容变更治理。

这些问题已记录，没有在本轮扩大修改范围。
