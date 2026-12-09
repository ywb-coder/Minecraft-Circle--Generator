# 20 P1 Test Report

日期：2026-12-09  
分支：`seo-p1-structure-growth`

## 1. 最终结果

| 检查 | 结果 |
|---|---|
| Unit tests | PASS，102 / 102 |
| TypeScript | PASS |
| ESLint（src/scripts，0 error gate） | PASS |
| Production build | PASS |
| Content fact check | PASS |
| Internal-link graph | PASS，66 / 66 hubs non-orphan |
| Sitemap / hreflang / links | PASS |
| P1 site audit | PASS，0 errors |
| Playwright E2E | PASS，271 / 271 |

## 2. Build

```powershell
npm run build
```

结果：

- 450 route-level static entries。
- 444 HTML pages。
- 442 sitemap URLs。
- 没有新增页面或 URL。

## 3. Unit Tests

```powershell
npm test
```

结果：

```text
Test Files  8 passed (8)
Tests       102 passed (102)
```

新增测试覆盖：

- allowlisted static shape path。
- Sphere 25 / Circle 13 / Torus 41/8 不得返回静态永久路径。
- filled / arc 不得返回 permanent static path。
- 已有 P0 shape facts 和内容事实测试继续通过。

## 4. TypeScript / ESLint

```powershell
npx tsc --noEmit
npx eslint src scripts --quiet
```

结果：0 errors。

## 5. Internal Link Graph

```powershell
npm run test:link-graph -- --out optimization-report/internal-link-graph.after.json
```

结果：

- pages：444。
- hubs：66。
- orphanHubs：0。
- 每个 hub 至少 3 inbound。
- Circle hub 最多 14 inbound。

逐页表见 `15-internal-linking.md`。

## 6. P1 Site Audit

```powershell
npm run test:p1
```

结果：

```json
{
  "pages": 444,
  "auditedPages": 442,
  "internalLinks": 7886,
  "brokenLinks": 0,
  "jsonLdBlocks": 1880,
  "ogUrlCoverage": "442/442",
  "ogLocaleCoverage": "442/442",
  "ogTitleCoverage": "442/442",
  "ogDescriptionCoverage": "442/442",
  "ogTypeCoverage": "442/442",
  "ogImageCoverage": "442/442",
  "duplicateTitleGroups": 0,
  "duplicateDescriptionGroups": 0,
  "schemaIdCount": 1518,
  "errors": []
}
```

## 7. Sitemap / Canonical / hreflang

```powershell
node check-links.cjs
```

结果：

```text
sitemap <loc>: 442  hreflang: 5046
HTML 页内 hreflang: 5046 (扫描 444 个页面)

404 的 sitemap loc: 0
404 的 sitemap hreflang: 0
404 的 HTML hreflang: 0
```

Content fact check 继续验证所有尺寸页 canonical 自指。

## 8. Playwright E2E

```powershell
npm run test:e2e
```

最终：

```text
total=271 pass=271 fail=0
```

重点覆盖：

- 7 shapes。
- 3 styles。
- 生成算法和 layer 交互。
- Builder、3D preview。
- PNG/SVG/CSV/JSON。
- Copy blocks、setblock。
- 完整分享状态重开。
- French locale 分享路径。
- Permalink allowlist 正反例。
- Desktop/tablet/mobile。
- 11 locale language switch。
- Shape page canonical/hreflang/FAQ/JSON-LD。
- llms 和 robots。
- 关键性能阈值。

分享专项：

- `02-interaction`：44 / 44。
- 分享 query 覆盖 tb/dp/tk/in/cx/cy/cz/z/ly。
- 重新打开分享链接后再次复制的 state 一致。

## 9. 移动端

E2E 390px mobile：

- 无水平溢出。
- 语言切换可用。
- 工具、preview 和 export tab 可用。
- 无 console error。

## 10. 最终 Git / 交付

- P0 commit：`97c5799`
- P1 分支：`seo-p1-structure-growth`
- P1 报告和代码在测试通过后作为独立 commit 提交。
- 没有 force push，没有 rewrite history。

## 11. 遗留

- 2–4 周后用真实 GSC CTR 验证 title/description 变化。
- Hub 正文仍可继续增加有价值的选型解释。
- 真实个人作者、逐页更新时间和 sitemap lastModified 仍需后续数据治理。
