# 19 GEO Entity Governance

日期：2026-12-09

## 1. 稳定实体 ID

新增 `src/lib/schema-entities.ts`：

| Entity | `@id` |
|---|---|
| Organization | `https://pixelcircle.online/#organization` |
| WebSite | `https://pixelcircle.online/#website` |
| SoftwareApplication | `https://pixelcircle.online/#software-application` |
| WebPage | `https://pixelcircle.online{path}#webpage` |
| BreadcrumbList | `https://pixelcircle.online{path}#breadcrumb` |
| FAQPage | `https://pixelcircle.online{path}#faq` |
| Dataset | `https://pixelcircle.online{path}#dataset` |
| BlogPosting | `https://pixelcircle.online{path}#article` |

## 2. 实体关系

首页：

- Organization 是稳定组织实体。
- WebSite publisher 引用 Organization。
- WebApplication publisher 引用 Organization。
- WebApplication 使用站点级稳定 ID。

尺寸页：

- WebPage publisher 引用 Organization。
- BreadcrumbList 使用当前路径的稳定 ID。
- FAQPage、Dataset 使用当前路径的稳定 ID。
- SoftwareApplication 复用站点级 stable ID。
- Dataset creator 引用 Organization。

博客：

- BlogPosting author 和 publisher 引用 Organization。
- `mainEntityOfPage` 引用 WebPage `@id`。
- BreadcrumbList 使用当前路径的稳定 ID。

Shape hub：

- ItemList 和 BreadcrumbList 使用当前 hub 路径的稳定 ID。

## 3. 不编造作者与资质

- 没有创建 Person 作者。
- 没有添加专家头衔、审稿人、奖项或组织资质。
- 当前可验证作者仍是 CircleGen Organization。
- 后续若公开真实作者，应新增 Person 实体，并让 Article author 引用该 ID。

## 4. JSON-LD 类型检查

本轮保留：

- Organization
- WebSite
- WebApplication / SoftwareApplication
- WebPage
- BreadcrumbList
- FAQPage
- Dataset
- BlogPosting
- ItemList

说明：

- FAQPage 仍能表达可见问答，但 Google 已不再展示 FAQ rich result；本轮目标是内容一致性，不是富媒体。
- 没有为了数量新增 Review、AggregateRating 或 Person。

## 5. 日期治理

当前机制：

- `CONTENT_UPDATED`：站点级最后有实质内容复核的日期，现为 2026-12-09。
- `PRIVACY_UPDATED`：隐私政策最后实质修改日期，保留 2026-10-24。
- 博客：使用每篇文章自己的 published / updated。
- Sitemap：没有伪造 `lastModified`。

原因：

- 尺寸页没有可靠的逐页修改历史。
- 构建时间不是内容修改时间。
- 统一把构建日期写进所有页面会制造虚假 freshness。

后续规则：

1. 只有正文、事实或结构化数据发生实质变化时才更新页面日期。
2. 可见更新日期、BlogPosting dateModified 和内容记录必须一致。
3. Sitemap `lastModified` 只有在建立逐页 source-of-truth 后才能启用。
4. 拼写、重排、重新构建和纯样式变化不更新日期。

## 6. 验证

- 构建后 JSON-LD 全部可解析。
- `p1-site-audit.mjs` 解析 1,880 个 JSON-LD block，0 语法错误。
- 尺寸页 `#webpage`、`#faq`、`#dataset` ID 不再出现重复 `#webpage#` 拼接。
- Home、Size、Blog 的 publisher/author/creator 使用同一 Organization `@id`。

## 7. 遗留

- 尚无可验证的个人作者或编辑实体。
- 没有逐页真实修改时间数据源。
- 同一 SoftwareApplication ID 在多个尺寸页重复引用是稳定的全局实体引用，不是重复页面实体。
