# Evidence Index

审计日期：2026-12-09

## 1. 代码与配置

| 证据 | 路径 |
|---|---|
| 技术依赖 | `package.json`、`package-lock.json` |
| 静态导出 | `next.config.ts` |
| 部署、跳转、CSP | `vercel.json` |
| sitemap | `src/app/sitemap.ts` |
| robots | `src/app/robots.ts` |
| 元数据 | `src/app/_seo/root-metadata.ts`、`src/app/_seo/shape-page.tsx` |
| 中心页 | `src/app/_seo/shape-hub.tsx` |
| JSON-LD | `src/app/_seo/jsonld.tsx`、`src/app/_seo/article-jsonld.tsx` |
| 几何引擎 | `src/lib/shapes/*` |
| 尺寸 allowlist | `src/lib/seo.ts` |
| 博客数据 | `src/lib/blog-content.ts` |
| llms | `src/app/llms.txt/route.ts`、`src/app/llms-full.txt/route.ts` |
| 交互工具 | `src/components/tool/CircleTool.tsx` |
| 分享和导出 | `src/lib/export.ts` |
| 测试 | `src/lib/**/*.test.ts`、`scripts/e2e/*` |

## 2. 构建和测试结果

| 检查 | 结果 |
|---|---|
| `npm test` | 95 / 95 pass |
| `npm run build` | pass，450 route entries，444 HTML |
| `node check-links.cjs` | 442 sitemap URL，0 broken target |
| 全站内部链接扫描 | 444 页，0 broken，68 zero-inbound |
| `npx eslint src scripts` | 0 errors，37 warnings |
| `npm run lint` | fail，被 stale build 目录污染 |
| Playwright E2E | 230 / 231 |

## 3. 线上状态

| 检查 | 文件或结果 |
|---|---|
| 442 条 sitemap URL | `diag-output/live-sitemap-status.csv` |
| 442 / 442 返回 200 | 本轮 PowerShell HTTP 检查 |
| canonical mismatch | 0 |
| hreflang reciprocity | 0 issues |
| missing image alt | 0 |
| JSON-LD syntax | 1,814 blocks，0 parse errors |
| FAQ visible mismatch | 320 pages |
| zero inbound | 68 pages，其中 66 hubs |

## 4. 页面 metadata 原始扫描

文件：

- `diag-output/page-metadata.csv`
- `diag-output/page-metadata2.csv`

字段：

- route
- title
- title length
- description
- description length
- canonical
- robots
- H1 count
- H2 count
- JSON-LD count
- JSON-LD types
- HTML byte size

关键统计：

- 69 titles > 60。
- 25 titles > 65。
- 10 duplicate title groups。
- 66 duplicate hub descriptions。
- 258 descriptions < 120。
- OG URL missing 444。
- OG type missing 387。
- OG image missing 68。

## 5. Lighthouse

本地文件：

- `diag-output/lighthouse-live-home-mobile.json`
- `diag-output/lighthouse-live-home-desktop.json`
- `diag-output/lighthouse-live-circle15-mobile.json`
- `diag-output/lighthouse-live-blog-mobile.json`

线上移动端：

- Home：Performance 0.93，LCP 1.1 s，CLS 0，TBT 310 ms。
- Circle 15：Performance 0.93，LCP 1.0 s，CLS 0，TBT 300 ms。
- Blog：Performance 0.95，LCP 1.0 s，CLS 0，TBT 250 ms。

线上桌面 Home：

- Performance 0.84。
- LCP 1.2 s。
- CLS 0。
- TBT 260 ms。

本地截图：

- `diag-output/home-mobile.png`
- `diag-output/home-desktop.png`
- `diag-output/circle15-mobile.png`
- `diag-output/circle15-desktop.png`
- `diag-output/es-home-mobile.png`

## 6. SERP

新生成文件：

- `docs/gsc/serp-20261209.csv`
- `docs/gsc/serp-detail-20261209.csv`
- `docs/gsc/serp-probe-20261209.csv`

历史 GSC/GA：

- `docs/gsc/gsc-20261024.md`
- `docs/seo-indexing-plan.md`
- `docs/keyword-research-competitor-analysis-20261026.md`
- `docs/geo/baseline.json`

## 7. 用户提供的 GA4 数据

目录：

- `E:\myselfProject\mc\分析数据\报告概况.csv`
- `E:\myselfProject\mc\分析数据\了解网站和_或应用流量概览.csv`
- `E:\myselfProject\mc\分析数据\流量获取情况_带来会话的主渠道组（默认渠道组）.csv`
- `E:\myselfProject\mc\分析数据\网页和屏幕_网页路径和屏幕类.csv`
- `E:\myselfProject\mc\分析数据\受众特征详情_国家_地区.csv`
- `E:\myselfProject\mc\分析数据\事件_事件名称.csv`
- `E:\myselfProject\mc\分析数据\查询_Google_搜索自然查询.csv`
- `E:\myselfProject\mc\分析数据\Google_自然搜索流量_着陆页_+_查询字符串.csv`
- `E:\myselfProject\mc\分析数据\查看用户互动度和留存率概览.csv`

窗口：

- 2026-11-09 至 2026-12-06。

关键数据：

- 569 active users、565 new users、684 sessions、4,289 events。
- Direct 497 sessions、8.65% engaged。
- Organic Search 176 sessions、51.14% engaged。
- AI Assistant 6 sessions、100% engaged、415.8 秒平均互动。
- Singapore 365 active users、0 engaged sessions。

详细分析见 `analytics/measurement-plan.md`。

## 8. 环境限制

| 项目 | 状态 | 原因 |
|---|---|---|
| 原始 GSC 导出 | BLOCKED | 本轮只有 GA4 内的 Search Console 联表，没有 Search Console 原始导出 |
| GA4 导出 | AVAILABLE | 用户已提供 2026-11-09 至 2026-12-06 的 9 个 CSV |
| Bing Webmaster | BLOCKED | 没有站点权限 |
| CrUX 字段数据 | BLOCKED | 没有 CrUX/GSC 数据 |
| Google 搜索结果自动化 | PARTIAL | Google 多次 reset 或验证码 |
| 关键词量 | BLOCKED | 没有 Keyword Planner/Ahrefs/Semrush/DataForSEO |
| AI 引用复测 | BLOCKED | 没有 ChatGPT/Gemini/Perplexity 采集权限 |

## 9. 可重复命令

```powershell
npm ci
npm test
npm run build
node check-links.cjs
npx tsc --noEmit
npx eslint src scripts
```

内链、metadata、FAQ 和 schema 扫描使用构建后的 `out/`，不依赖客户端运行。

Lighthouse：

```powershell
$env:CHROME_PATH='C:\Program Files\Google\Chrome\Application\chrome.exe'
npx --yes lighthouse@latest 'https://pixelcircle.online/' `
  --quiet `
  --chrome-flags='--headless --no-sandbox --disable-gpu' `
  --only-categories=performance,accessibility,best-practices,seo `
  --form-factor=mobile `
  --screenEmulation.mobile=true `
  --output=json `
  --output-path=diag-output/lighthouse-live-home-mobile.json
```
