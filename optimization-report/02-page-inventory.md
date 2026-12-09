# 02 Page Inventory

审计日期：2026-12-09  
构建基线：`611ca41`  
HTML 页面：444  
Sitemap URL：442  
Live 200：442 / 442

## 1. 页面总量

| Locale | HTML 页面 | Sitemap URL | 博客 |
|---|---:|---:|---|
| en | 49 | 47 | 1 index + 6 guides |
| es | 43 | 43 | 1 index + 6 guides，本地化 slug |
| de | 43 | 43 | 1 index + 6 guides |
| fr | 43 | 43 | 1 index + 6 guides |
| pt | 43 | 43 | 1 index + 6 guides |
| ru | 43 | 43 | 1 index + 6 guides |
| it | 36 | 36 | 无本地博客 |
| pl | 36 | 36 | 无本地博客 |
| tr | 36 | 36 | 无本地博客 |
| id | 36 | 36 | 无本地博客 |
| zh | 36 | 36 | 无本地博客 |

英文的 2 个额外 HTML 页面是 `/404/` 和 `/_not-found/`，不进入 sitemap。

最新 GA4 窗口（2026-11-09 至 2026-12-06）包含 2026-11-26 crawl-surface 收口前的旧路径，例如 `/circle/13/`、`/sphere/11/` 和 `/torus/41/8/`。这些是历史访问记录，不是当前页面清单。

## 2. 页面类型

| 页面类型 | 数量 | 示例 | 核心作用 |
|---|---:|---|---|
| 首页 | 11 | `/`、`/es/`、`/zh/` | 完整交互工具、FAQ、对比、来源 |
| 形状中心页 | 66 | `/circle/`、`/de/sphere/` | 列出允许索引尺寸和精确块数 |
| 尺寸蓝图页 | 319 | `/circle/15/`、`/es/oval/21/9/` | 2D 图、块数、材料、步骤、导出入口 |
| 博客索引 | 6 | `/blog/`、`/ru/blog/` | 文章列表 |
| 博客文章 | 36 | `/blog/minecraft-circle-guide/` | 建造指南、FAQ、工具入口 |
| 信任页 | 4 | `/about/`、`/privacy/` | 关于、联系、隐私、条款 |
| 404 | 2 | `/404/`、`/_not-found/` | noindex 错误页 |

## 3. 可索引尺寸页

allowlist 共 29 个路径，每个覆盖 11 种语言：

| 形状 | 路径 | 单语言数量 |
|---|---|---:|
| Circle | `/circle/{7,9,11,15,21,25,31,33,41,49,51,65,101}/` | 13 |
| Sphere | `/sphere/{15,21,31,51,101}/` | 5 |
| Dome | `/dome/{15,21,31}/` | 3 |
| Oval | `/oval/{15/7,21/9,31/15,41/21}/` | 4 |
| Torus | `/torus/{21/4,33/6}/` | 2 |
| Ellipsoid | `/ellipsoid/{15/11/7,21/15/9}/` | 2 |

合计 29 个路径 × 11 个 locale = 319 个尺寸页。

## 4. 核心工具流程

1. 用户在首页选择形状。
2. 输入尺寸、样式、厚度、坐标等参数。
3. 客户端通过 `generateShape()` 计算结果。
4. 页面显示 2D 蓝图、块数、层数、坐标和行数量。
5. 用户可切换 3D 预览、逐层视图和 Builder mode。
6. 用户可导出 PNG、SVG、CSV、JSON，或复制方块和 `/setblock`。
7. 白名单尺寸可跳到对应的静态尺寸页。

静态尺寸页不运行交互工具，而是：

1. 显示预计算图形。
2. 显示块数、材料、层数、尺寸差异。
3. 提供滚动画布、逐行表和相邻尺寸链接。
4. 用按钮返回首页工具并预填参数。
5. 显示相关指南和其他图形。

## 5. 页面关系

当前实际结构：

```text
Home
├── Shape size pages
│   ├── Related size pages
│   ├── Other shape size pages
│   └── Blog guides
├── Blog index
│   └── Blog articles
├── About
├── Contact
├── Privacy
└── Terms

Shape hubs (/circle/, /sphere/, ...)
└── No inbound HTML links from homepage or size pages
```

全站 HTML 图检查结果：

- 0 broken internal targets。
- 68 个页面没有任何入链。
- 其中 66 个是所有语言的 6 个形状中心页。
- 另外 2 个是 noindex 404 页面。

这说明中心页“存在并被 sitemap 收录”，但没有进入用户和爬虫的真实链接图。

## 6. 内容质量分层

### A 类：核心页面

- 11 个首页。
- 319 个尺寸页。
- 6 个英文博客文章。
- 6 个西班牙语博客文章。
- About、Contact、Privacy、Terms。

### B 类：有数据但正文薄

- 66 个形状中心页。
- 中心页正文约 52 到 93 个词，主要内容是尺寸表。
- 表格数据有真实价值，但标题、描述和正文场景高度模板化。

### C 类：需要复核的本地化内容

- de、fr、pt、ru 的 24 个博客文章。
- 24 个本地化文章中，14 个正文不足 250 个可见词；如果把博客索引页也算入，则 28 个本地化博客页中有 17 个不足 250 词。
- 这 4 种语言的博客在代码中明确标记为 machine-translated。
- 数据错误、语言自然度和用户价值没有经过本地审核。

## 7. 重复和薄弱点

- 66 个中心页按语言共用同一段描述，每种语言有 6 个页面使用完全相同的 description。
- 20 个页面落入 10 个重复 title 组。
- 69 个 title 超过 60 字符，25 个超过 65 字符。
- 258 个 description 少于 120 字符。
- 所有 444 页都缺 `og:url`。
- 387 个页面缺 `og:type`。
- 66 个中心页缺 `og:image`。
- Oval 和 Ellipsoid 的标题与描述使用错误维度标签。
- Torus 标题未包含管径。

## 8. 页面保留建议

不要立即增加新尺寸页。先执行：

1. 修正所有尺寸页的维度、块数和 schema。
2. 让中心页获得首页和尺寸页的真实内链。
3. 给中心页增加独特选型、错误、材料和建造说明。
4. 对 de、fr、pt、ru 博客逐页做事实、关键词和语言审核。
5. 未被审核的本地化文章可临时 `noindex, follow` 或撤出 sitemap，但不能在错误数据仍公开时继续扩产。
