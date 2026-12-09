# 15 Internal Linking

日期：2026-12-09  
分支：`seo-p1-structure-growth`

## 1. 修改前

静态 HTML 图扫描结果：

- HTML 页面：444。
- 形状中心页：66，即 6 个形状 × 11 个 locale。
- 修改前 66 / 66 个中心页 contextual inbound 为 0。
- 首页只链接具体尺寸页，不链接 `/circle/` 等中心页。
- 尺寸页没有指向所属形状中心的 breadcrumb。

基线文件：

- `optimization-report/internal-link-graph.before.json`

## 2. 目标结构

```text
Localized home
├── Circle hub
│   ├── 13 indexable circle size pages
│   └── circle guides where localized blog content exists
├── Sphere hub
│   └── 5 indexable sphere size pages
├── Dome hub
│   └── 3 indexable dome size pages
├── Oval hub
│   └── 4 indexable oval size pages
├── Torus hub
│   └── 2 indexable torus size pages
└── Ellipsoid hub
    └── 2 indexable ellipsoid size pages

Size page
└── Home / Shape hub / current size breadcrumb
```

## 3. 实现

修改文件：

- `src/components/HomePage.tsx`
- `src/app/_seo/shape-page.tsx`
- `src/app/_seo/shape-hub.tsx`
- `src/components/SiteFooter.tsx`
- `src/lib/seo.ts`

首页：

- 新增本语言 6 个形状中心入口。
- 锚文本由本地化形状名和 `all sizes` 文案组成。
- 不链接其他 locale。

尺寸页：

- 新增可见 breadcrumb：站点名 / 所属形状 / 当前尺寸。
- 形状节点链接到对应 locale 的中心页。
- BreadcrumbList 与可见 breadcrumb 使用同一组 URL。

中心页：

- 标题从模糊的 `Circle — all sizes` 改为 `Minecraft Circle — all sizes`，并使用本地化形状名。
- 仅已有本地博客的 en/es/de/fr/pt/ru 展示本地指南入口。
- tr/it/pl/id/zh 不向英文博客做跨语言回退链接。

页脚：

- 只在存在本地博客的 locale 显示 Blog。
- 避免 tr/it/pl/id/zh 从本地页面跳到英文博客。

## 4. 入链模式

| 模式 | Hub | 入链来源 |
|---|---|---|
| A | Circle | 本语言首页 + 13 个可索引 circle 尺寸页 |
| B | Sphere | 本语言首页 + 5 个可索引 sphere 尺寸页 |
| C | Dome | 本语言首页 + 3 个可索引 dome 尺寸页 |
| D | Oval | 本语言首页 + 4 个可索引 oval 尺寸页 |
| E | Torus | 本语言首页 + 2 个可索引 torus 尺寸页 |
| F | Ellipsoid | 本语言首页 + 2 个可索引 ellipsoid 尺寸页 |

Circle 尺寸：7、9、11、15、21、25、31、33、41、49、51、65、101。  
Sphere 尺寸：15、21、31、51、101。  
Dome 尺寸：15、21、31。  
Oval 尺寸：15/7、21/9、31/15、41/21。  
Torus 尺寸：21/4、33/6。  
Ellipsoid 尺寸：15/11/7、21/15/9。

## 5. 66 个中心页逐项结果

| Locale | Hub | Inbound | 模式 |
|---|---|---:|---|
| en | `/circle/` | 14 | A |
| en | `/sphere/` | 6 | B |
| en | `/dome/` | 4 | C |
| en | `/oval/` | 5 | D |
| en | `/torus/` | 3 | E |
| en | `/ellipsoid/` | 3 | F |
| de | `/de/circle/` | 14 | A |
| de | `/de/sphere/` | 6 | B |
| de | `/de/dome/` | 4 | C |
| de | `/de/oval/` | 5 | D |
| de | `/de/torus/` | 3 | E |
| de | `/de/ellipsoid/` | 3 | F |
| es | `/es/circle/` | 14 | A |
| es | `/es/sphere/` | 6 | B |
| es | `/es/dome/` | 4 | C |
| es | `/es/oval/` | 5 | D |
| es | `/es/torus/` | 3 | E |
| es | `/es/ellipsoid/` | 3 | F |
| fr | `/fr/circle/` | 14 | A |
| fr | `/fr/sphere/` | 6 | B |
| fr | `/fr/dome/` | 4 | C |
| fr | `/fr/oval/` | 5 | D |
| fr | `/fr/torus/` | 3 | E |
| fr | `/fr/ellipsoid/` | 3 | F |
| pt | `/pt/circle/` | 14 | A |
| pt | `/pt/sphere/` | 6 | B |
| pt | `/pt/dome/` | 4 | C |
| pt | `/pt/oval/` | 5 | D |
| pt | `/pt/torus/` | 3 | E |
| pt | `/pt/ellipsoid/` | 3 | F |
| tr | `/tr/circle/` | 14 | A |
| tr | `/tr/sphere/` | 6 | B |
| tr | `/tr/dome/` | 4 | C |
| tr | `/tr/oval/` | 5 | D |
| tr | `/tr/torus/` | 3 | E |
| tr | `/tr/ellipsoid/` | 3 | F |
| it | `/it/circle/` | 14 | A |
| it | `/it/sphere/` | 6 | B |
| it | `/it/dome/` | 4 | C |
| it | `/it/oval/` | 5 | D |
| it | `/it/torus/` | 3 | E |
| it | `/it/ellipsoid/` | 3 | F |
| ru | `/ru/circle/` | 14 | A |
| ru | `/ru/sphere/` | 6 | B |
| ru | `/ru/dome/` | 4 | C |
| ru | `/ru/oval/` | 5 | D |
| ru | `/ru/torus/` | 3 | E |
| ru | `/ru/ellipsoid/` | 3 | F |
| pl | `/pl/circle/` | 14 | A |
| pl | `/pl/sphere/` | 6 | B |
| pl | `/pl/dome/` | 4 | C |
| pl | `/pl/oval/` | 5 | D |
| pl | `/pl/torus/` | 3 | E |
| pl | `/pl/ellipsoid/` | 3 | F |
| id | `/id/circle/` | 14 | A |
| id | `/id/sphere/` | 6 | B |
| id | `/id/dome/` | 4 | C |
| id | `/id/oval/` | 5 | D |
| id | `/id/torus/` | 3 | E |
| id | `/id/ellipsoid/` | 3 | F |
| zh | `/zh/circle/` | 14 | A |
| zh | `/zh/sphere/` | 6 | B |
| zh | `/zh/dome/` | 4 | C |
| zh | `/zh/oval/` | 5 | D |
| zh | `/zh/torus/` | 3 | E |
| zh | `/zh/ellipsoid/` | 3 | F |

## 6. 验证

命令：

```powershell
npm run test:link-graph -- --out optimization-report/internal-link-graph.after.json
```

结果：

- pages：444
- hubs：66
- orphanHubs：0
- 每个 hub 至少 3 个 contextual inbound
- 最大 hub 入链为 14，没有把全站所有页面机械链接到每个 hub

额外检查：

- `check-links.cjs`：442 sitemap URLs、5,046 hreflang，0 missing target。
- `p1-site-audit.mjs`：0 broken internal links。

## 7. 遗留

- Hub 页面正文仍较短，下一步应增加可真正帮助选择的尺寸解释，而不是继续增加链接数量。
- 中心页已有入链，但外部链接和真实抓取/索引变化仍需后续 GSC 数据验证。
