# 07 Technical SEO

审计日期：2026-12-09  
项目：Next.js 16.3 静态导出  
线上域名：https://pixelcircle.online/

## 1. 技术 SEO 状态表

| 项目 | 状态 | 证据 |
|---|---|---|
| 初始 HTML 正文 | PASS | `curl` 可读到 H1、表格、步骤和 JSON-LD |
| 静态导出 | PASS | `npm run build` 成功 |
| 页面状态码 | PASS | 442 / 442 sitemap URL 返回 200 |
| 未知 URL | PASS | 返回真实 404 |
| Canonical | PASS | 444 页扫描，0 个路径不一致 |
| Hreflang | PASS | 438 页，5,046 个标签，互指问题 0 |
| x-default | PASS | 首页、形状页、博客页均存在 |
| HTML lang | PASS | 线上 en/es 等页面语言正确 |
| Trailing slash | PASS | 无斜杠 URL 跳到带斜杠 |
| HTTP/HTTPS | PASS | HTTP 跳 HTTPS |
| www/裸域 | PASS | www 301 到裸域 |
| Sitemap | PASS with improvements | 442 唯一 URL，0 重复，0 404 |
| Sitemap lastmod | MISSING | 当前没有 lastModified |
| robots.txt | PASS | 全允许，sitemap 已声明 |
| AI crawler UA | PASS | 7 个测试 UA 全部 200 |
| JSON-LD 语法 | PASS | 1,814 块全部 parse |
| JSON-LD 内容准确性 | FAIL | FAQ 不可见，Dataset 有误导字段 |
| 内部链接 | FAIL | 0 broken，但 66 个中心页零入链 |
| 图片 alt | PASS | 0 missing |
| 响应式 | PASS | 390px 和 1440px 无横向溢出 |
| Lighthouse SEO | PASS | 线上移动端 1.00 |
| 真实字段 CWV | BLOCKED | 没有 CrUX/GSC 当前权限 |

## 2. 构建产物

`npm run build`：

- Next.js 16.3.0，Turbopack。
- 450 个 static generation 条目。
- 444 个 `index.html`。
- `scripts/clean-rsc.mjs` 清理重 RSC payload。
- 输出是纯静态 `out/`。

检查命令结果：

```text
node check-links.cjs
sitemap <loc>: 442
hreflang: 5046
HTML 页内 hreflang: 5046
404 的 sitemap loc: 0
404 的 sitemap hreflang: 0
404 的 HTML hreflang: 0
```

全部 HTML 内部链接图：

```text
pages=444
broken_internal_targets=0
zero_inbound_pages=68
shape_hubs_zero_inbound=66
noindex_404_zero_inbound=2
```

## 3. 线上状态码与跳转

| URL | 结果 |
|---|---|
| `https://pixelcircle.online/` | 200 |
| `http://pixelcircle.online/` | 一次跳转到 HTTPS |
| `https://www.pixelcircle.online/` | 一次跳转到裸域 |
| `http://www.pixelcircle.online/` | 两次跳转到 HTTPS 裸域 |
| `/circle/15` | 跳到 `/circle/15/` |
| `/circle/13/` | 404 |
| `/torus/41/8/` | 404 |
| `/ellipsoid/25/17/11/` | 404 |
| `/unknown-page-audit/` | 404 |

响应头：

- Vercel。
- HSTS：`max-age=63072000`。
- `X-Content-Type-Options: nosniff`。
- `Referrer-Policy: strict-origin-when-cross-origin`。
- Brotli 压缩。
- HTML `Cache-Control: public, max-age=0, must-revalidate`。

## 4. Sitemap

当前 sitemap：

- 442 条 `<loc>`。
- 5,050 个 sitemap hreflang link 条目。
- 11 个首页。
- 319 个尺寸页。
- 66 个中心页。
- 42 个博客索引和文章。
- 4 个信任页。

通过：

- URL 唯一。
- 不含 noindex 404。
- 全部 URL 线上 200。
- 全部 hreflang 目标存在。

待改进：

- 没有 `lastModified`。
- 当前 `priority` 和 `changeFrequency` 为静态值，只作为提示。
- `llms.txt` 和 `llms-full.txt` 不在 sitemap 是正常现象，但其内部链接必须另外检查。

## 5. Canonical 与 hreflang

构建扫描：

- canonical 缺失：2，均为 noindex 404。
- canonical 与当前 route 不一致：0。
- canonical 目标为 404：0。

可索引页面：

- 396 页有 12 个 hreflang 链接：11 个 locale + x-default。
- 44 个博客页根据已发布 locale 使用较小 hreflang cluster。
- 4 个英文信任页没有 hreflang，这是合理设计。

注意：

- hreflang 目前同时出现在 HTML head 和 sitemap。
- 两种实现必须保持完全一致。
- 当前 reciprocity 检查 PASS。

## 6. robots 与 AI 访问

robots.txt：

- `User-agent: *` Allow `/`。
- 显式 Allow GPTBot、OAI-SearchBot、ChatGPT-User、PerplexityBot、ClaudeBot、Google-Extended、Applebot-Extended、Bytespider、Cohere-AI、Diffbot。
- Sitemap 指向 `https://pixelcircle.online/sitemap.xml`。

风险：

- 当前同时允许搜索抓取和模型训练。
- 这不是技术错误，而是商业策略尚未显式化。
- 如果未来要禁止训练但保留搜索引用，需要 static `public/robots.txt` 或可写 Content-Signal 的等价方案。
- 不需要仅为了“GEO”阻止 GPTBot 或 ClaudeBot。

## 7. 结构化数据

构建中有 1,814 个 JSON-LD 块：

| 类型 | 数量 | 状态 |
|---|---:|---|
| FAQPage | 366 | 语法 PASS，320 页可见性 FAIL |
| BreadcrumbList | 355 | 语法 PASS |
| WebPage | 319 | 语法 PASS |
| SoftwareApplication | 319 | 语法 PASS |
| Dataset | 319 | 语法 PASS，字段语义需修 |
| ItemList | 66 | 语法 PASS |
| BlogPosting | 36 | 语法 PASS |
| Organization | 12 | 语法 PASS，实体 ID 不一致 |
| WebSite | 11 | 语法 PASS |
| WebApplication | 11 | 语法 PASS |

具体问题：

1. 319 个尺寸页的 FAQ 问题不在可见 HTML。
2. `/es/blog/como-hacer-circulos-minecraft/` 有 3 个 schema-only FAQ。
3. `/sphere/15/` 的 Dataset `outlineBlockCount` 为 1，实际用户看到的总 shell 为 482。
4. Organization、WebSite、WebApplication 没有共享稳定 `@id`。
5. `dateModified` 统一写成 2026-10-26，不能表达真实页面级更新。

## 8. 内部链接

在 444 个 HTML 页面中发现：

- 0 个坏链接。
- 68 个零入链页面。
- 66 个是中心页。
- 首页链接了 5 个尺寸页，但没有链接 `/circle/`、`/sphere/`、`/dome/`、`/oval/`、`/torus/`、`/ellipsoid/`。
- 尺寸页链接相关尺寸和其他形状尺寸，但没有 breadcrumb 指向中心页。

建议目标：

- 每个中心页至少 3 个上下文入链。
- 首页直接链接 6 个中心页。
- 每个尺寸页有 `Home > Shape > Size` breadcrumb。
- 每个中心页链接所属指南和工具。

## 9. Open Graph

| 项目 | 缺失页面 |
|---|---:|
| `og:url` | 444 / 444 |
| `og:type` | 387 / 444 |
| `og:image` | 68 / 444 |
| `og:title` | 2，均为 404 |
| `og:description` | 2，均为 404 |
| Twitter title/description/image/card | 2，均为 404 |

共享模板应在同一处生成 canonical、OG URL 和 JSON-LD URL，避免再次分裂。

## 10. 性能

线上 Lighthouse 移动端：

| 页面 | Perf | LCP | CLS | TBT | TTI |
|---|---:|---:|---:|---:|---:|
| 首页 | 0.93 | 1.1 s | 0 | 310 ms | 4.7 s |
| `/circle/15/` | 0.93 | 1.0 s | 0 | 300 ms | 4.3 s |
| `/blog/minecraft-circle-guide/` | 0.95 | 1.0 s | 0 | 250 ms | 4.3 s |

线上 Lighthouse 桌面首页：

- Perf 0.84。
- LCP 1.2 s。
- CLS 0。
- TBT 260 ms。
- TTI 4.7 s。

具体审计：

- LCP 和 CLS 通过。
- TBT 高于 200 ms 目标。
- 未使用 JavaScript 约 103 到 122 KiB。
- 尺寸页图片缺乏显式 width/height。
- 主线程执行和交互准备时间有优化空间。
- 真实 INP 未获得，不能宣称字段 CWV 已通过。

## 11. 构建与质量门禁

通过：

- `npm ci`
- `npm test`：95 / 95
- `npm run build`
- 构建后 `npx tsc --noEmit`
- `npx eslint src scripts`：0 errors
- static link checker

失败或需修正：

- `npm run lint`：扫描 stale build 目录，4,493 errors。
- Playwright：230 / 231，唯一失败是旧的 `/sphere/33/` noindex 预期。
- 首次 clean install 后直接运行 `tsc` 会因 `.next/types` 未生成而报 `PageProps`。
- npm audit：2 critical、6 high、9 moderate。

## 12. 发布门禁建议

上线前至少要求：

```text
npm test
npx tsc --noEmit
npm run build
node check-links.cjs
npx eslint src scripts
llms link checker
internal-link orphan checker
metadata/schema visible-content checker
Playwright mobile and desktop smoke
Lighthouse mobile for home, one shape page, one blog page
```

`npm run lint` 本身也要修复为只扫描源码，不能被历史构建目录污染。
