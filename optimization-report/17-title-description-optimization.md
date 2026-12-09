# 17 Title And Description Optimization

日期：2026-12-09

## 1. 数据口径

使用数据：

- GSC landing-page 联表：2026-11-09 至 2026-12-06。
- GSC query 联表：同窗口。
- 第一轮关键词研究：`05-keyword-research.md`。
- SERP 探针：`docs/gsc/serp-detail-20261209.csv`。

口径限制：

- Query 展示不能直接归因到某个 landing page。
- Landing-page CTR 与 query CTR 是两套口径。
- 当前没有 Keyword Planner、Ahrefs、Semrush 搜索量和难度。
- 本轮不使用年度年份、最高级和虚假承诺。

## 2. 优化规则

1. 主查询尽量靠前。
2. 首页保留 `Minecraft Circle Generator` 的明确工具意图。
3. 尺寸页先写 `Minecraft {W}x{H} Circle`，再写 blueprint 和真实块数。
4. 法语使用本地表达 `Cercle Minecraft`，不直接翻译英文词序。
5. Description 说明可实际操作，不写无法验证的“最好”“唯一”。
6. 只改有页面级低 CTR 或明确 query 意图缺口的页面。
7. 高 CTR 页面不因统一模板而盲改。

## 3. 实际修改

| Page | 修改前 | 修改后 | 证据 |
|---|---|---|---|
| `/` | `Minecraft Circle Generator — Free Block Blueprints` | `Minecraft Circle Generator - Block-by-Block Blueprints` | 7 clicks / 984 impressions / CTR 0.71% / avg 12.28；query `circle generator` 570 impressions / 0 click / avg 8.69 |
| `/fr/` | `Générateur de Cercles Minecraft — Plans Gratuits` | `Générateur de Cercle Minecraft - Plan Bloc par Bloc` | query `cercle minecraft` 57 impressions / 0 click / avg 1.40；这是 query 级证据，页面归属为判断 |
| `/circle/21/` | `Minecraft 21x21 Circle Blueprint — 56 Blocks PNG` | `Minecraft 21x21 Circle Blueprint: 56 Block Ring` | query `21x21 circle minecraft` 13 impressions / 0 click / avg 6.23；query 与页面主题一致但非 landing-page 归因 |
| `/circle/33/` | `Minecraft 33x33 Circle Blueprint — 112 Blocks PNG` | `Minecraft 33x33 Circle Blueprint: 112 Block Ring` | 4 clicks / 233 impressions / CTR 1.72% / avg 7.17 |
| `/fr/circle/33/` | `Minecraft 33x33 Cercle — 112 blocs` | `Cercle Minecraft 33x33 : plan de 112 blocs` | 3 clicks / 164 impressions / CTR 1.83% / avg 2.44 |

补充：

- `/circle/33/` 和 `/fr/circle/33/` description 同步改写为可见功能和真实数据。
- 首页 description 改为 143 字符，明确复制、PNG/SVG/setblock 和 Java/Bedrock。
- French 首页 description 为 134 字符，保持本地语言。

## 4. 中心页标题

66 个中心页从：

```text
{Shape} — all sizes
```

改为：

```text
Minecraft {localized shape name} — {localized “all sizes”}
```

原因：

- 原标题缺少 `Minecraft` 工具意图。
- 同一形状跨 locale 的旧模板容易形成重复结构。
- Hub 标题现在由形状名和本地化后缀组成，页面 title 唯一。

## 5. 只做分类、不盲改的页面

| Page | 观察到的情况 | 本轮处理 |
|---|---|---|
| `/circle/41/` | 4 clicks / 116 impressions，CTR 3.45% | 保留标题，不为了统一模板冒 CTR 风险 |
| `/it/circle/33/` | 2 clicks / 44 impressions，CTR 4.55% | 保留标题 |
| `/es/` | 11 clicks / 384 impressions，CTR 2.86% | 现有本地标题已覆盖主要西语工具意图，本轮只补 OG |

## 6. 最终检查

- 可索引页面 title 重复组：0。
- 可索引页面 description 重复组：0。
- 目标 title 长度：
  - `/`：54。
  - `/fr/`：51。
  - `/circle/21/`：59。
  - `/circle/33/`：60。
  - `/fr/circle/33/`：54。
- Title、H1 和真实生成事实未冲突。

## 7. 遗留

- 标题改动后的 CTR 需要等待新的 GSC 窗口，至少 2–4 周后再判断。
- 不能根据本轮 SERP 探针预测排名提升。
- 西语和俄语已有较健康点击，下一轮应优先基于更新后的 page-query 联表做局部迭代。
