# 25 Growth Opportunity Research

日期：2026-12-09

## 1. 证据来源

- 用户提供的 GSC landing-page 与 query 联表：2026-11-09 至 2026-12-06。
- 2026-12-09 Bing 公开 SERP 探针：`docs/gsc/p4-growth-serp-20261209.csv`。
- 第一轮竞品公开页面审计：`06-competitor-analysis.md`。
- 当前 66 hub、319 size pages 和工具功能。

不可用：

- Google Keyword Planner。
- Ahrefs / Semrush / DataForSEO。
- Bing Webmaster Tools。
- 真实搜索量、KD、外链数。

## 2. 已验证需求

| 需求 | 证据 | 现有承接 |
|---|---|---|
| `circle generator` | 570 impressions / 0 click / avg 8.69 | `/` |
| `cercle minecraft` | 57 impressions / 0 click / avg 1.40 | `/fr/`、`/fr/circle/` |
| 21×21 circle | 13 impressions / 0 click / avg 6.23 | `/circle/21/` |
| 33 diameter circle | 11 impressions / 0 click / avg 6.45 | `/circle/33/` |
| French Circle 33 landing | 3 clicks / 164 impressions / avg 2.44 | `/fr/circle/33/` |
| Spanish homepage | 11 clicks / 384 impressions | `/es/` |
| Russian homepage | 13 clicks / 360 impressions | `/ru/` |

这些是真实曝光/点击数据，不支持推断搜索总量或未来增幅。

## 3. 研究方向的 SERP 结果

2026-12-09 Bing 探针：

- `minecraft circle blueprint`：只解析到 1 条公开结果。
- `minecraft circle generator layers`：10 条，主要被 Minecraft 官方页占据。
- `minecraft sphere blueprint`：10 条，样本意图混杂。
- `minecraft dome generator`：10 条，样本意图混杂。
- `minecraft circle generator png download`：10 条，样本被官方页占据。
- `minecraft building guide circle`：10 条，样本被官方页占据。

判断：

- 当前 Bing 结果质量不足以估计竞争度。
- 不能因为关键词听起来合适就创建 URL。
- 需要 Google/Bing 的本地化结果、搜索量和真实 landing page 数据。

## 4. 机会评估

### Circle blueprint

- 页面能力：已验证。
- 现有资产：首页、Circle hubs、13 size pages、circle guides。
- 建议：增强现有 circle hub 和 size pages，不新建页面。

### Circle with layers

- 页面能力：sphere/dome/torus/ellipsoid 有层；平面 circle 有 thickness/inner。
- 风险：用户可能把“layers”理解为 3D layer stack，也可能理解为 2D thickness。
- 建议：在现有 circle 和 sphere 页面解释两种含义，不单独造模糊页面。

### Sphere blueprint

- 页面能力：已验证。
- 现有资产：`/sphere/` hub、5 个 indexable sizes、sphere guide。
- 建议：优先增强 `/sphere/` hub，增加 layer table 和尺寸选择解释。

### Dome generator

- 页面能力：已验证。
- 现有资产：`/dome/` hub、3 个 sizes、dome guide。
- 建议：测试 `Minecraft Dome Generator — Blueprints & Sizes` 的 title，但只作为内容实验。

### PNG download

- 页面能力：已验证。
- 差异化：所有 size 页面已有 PNG。
- 建议：在 hub 和工具说明中解释 PNG/SVG/CSV/JSON 的实际差异，不创建下载聚合页。

### Minecraft building guide

- 现有资产：circle、sphere、dome、oval、tower 指南。
- 建议：改进已有指南的尺寸选择、从工具回到指南的路径和真实示例，不批量增加主题。

## 5. 竞品内容借鉴

Observed：

- Plotz：用建筑场景组织 3D 模型入口。
- Mcgic：How to Use、Use Cases、Pro Tips、FAQ、Tutorials。
- Godlike.Host：head term 与 title、H1、工具入口一致。
- CartoVoxel：逐行数量、厚度、填充和 PNG 清楚表达。

Inferred：

- CircleGen 已经有更广的形状和语言覆盖，下一步应提高单个 hub 的可引用性。
- Schematic/WorldEdit 是竞品常用能力，但实现成本高，需作为产品项目评估。

## 6. 功能与留存机会

| Opportunity | 用户价值 | 实现成本 | 当前证据 |
|---|---|---|---|
| Print / PDF blueprint | 桌面建造和课堂使用 | Medium | 竞品 Plotz 有 print；未验证需求规模 |
| `.schem` / WorldEdit | 大结构快速导入 | High | 竞品公开宣称 |
| Layer permalink | 直接打开某一层 | Low | 当前状态已有 layerIndex |
| 材料清单导出 | 准备材料 | Low/Medium | 页面已有 blocks/stacks |
| Embeddable widget | 社区引用和外链 | Medium | 未验证 |
| Markdown/JSON blueprint | AI/工具复用 | Low | 已有 JSON 导出基础 |

不要在没有使用数据时按顺序全部开发。

## 7. 推荐实验

1. 先优化已有 Circle/Sphere/Dome hubs，不新增 URL。
2. 为 layer view 增加可分享 query state，观察 `copy_link` 和回访。
3. 测试材料清单导出是否被使用。
4. 用真实 GSC 数据验证 blueprint、layers、PNG 方向的页面级需求。
5. 通过社区反馈再决定 `.schem` 或 embed。

## 8. 不应做

- 不创建“best X”自夸榜单。
- 不为未验证长尾批量生成薄页。
- 不把 SERP 样本里的官方站结果解释成这些关键词没有机会。
- 不编造搜索量、用户反馈或外链价值。
