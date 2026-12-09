# 18 Open Graph Audit

日期：2026-12-09

## 1. 修改前

静态 HTML 扫描：

| 字段 | 覆盖 |
|---|---:|
| `og:title` | 442 / 444 |
| `og:description` | 442 / 444 |
| `og:image` | 442 / 444 |
| `og:type` | 442 / 444 |
| `og:url` | 385 / 444 |
| `og:locale` | 0 / 444 |

缺少的 2 个 title/description/image/type 是 404 页面。

真实缺口：

- 59 个可索引或非形状页面缺 `og:url`。
- 全部页面缺 `og:locale`。

## 2. 统一生成器

新增：

- `src/lib/metadata.ts`

`pageSocialMetadata()` 统一生成：

- `og:title`
- `og:description`
- `og:url`
- `og:type`
- `og:image`
- `og:locale`
- Twitter card/title/description/image

OG locale：

| Locale | OG locale |
|---|---|
| en | en_US |
| de | de_DE |
| es | es_ES |
| fr | fr_FR |
| pt | pt_BR |
| tr | tr_TR |
| it | it_IT |
| ru | ru_RU |
| pl | pl_PL |
| id | id_ID |
| zh | zh_CN |

## 3. 页面图片策略

| 页面类型 | 图片 |
|---|---|
| 首页/博客索引 | `/og-image.webp` |
| 尺寸页 | 该尺寸自己的生成的 WebP blueprint |
| Shape hub | 对应形状的代表性 blueprint |
| 博客文章 | 文章自身的 blueprint 图片 |
| About/Contact/Privacy/Terms | CircleGen 512px logo |

没有生成虚假的产品截图，也没有为所有页面复用一张无关图片。

## 4. 覆盖范围

修改文件包括：

- 11 个 locale 首页。
- 42 个博客索引/文章页。
- About、Contact、Privacy、Terms。
- 319 个尺寸页。
- 66 个 shape hubs。

## 5. 验证

命令：

```powershell
npm run test:p1
```

结果：

```text
auditedPages: 442
ogUrlCoverage: 442/442
ogLocaleCoverage: 442/442
ogTitleCoverage: 442/442
ogDescriptionCoverage: 442/442
ogTypeCoverage: 442/442
ogImageCoverage: 442/442
```

`/404/` 和 `/_not-found/` 不属于可索引页面，未计入 442 页覆盖率。

## 6. 遗留

- 如果以后为 About 或博客索引制作专用 1200×630 图，可以替换当前品牌图。
- OG 图片尺寸属性当前没有为不同尺寸 blueprint 伪造 1200×630 元数据。
