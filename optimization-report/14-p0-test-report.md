# 14 P0 Test Report

日期：2026-12-09  
分支：`seo-p0-fact-fixes`  
基线提交：`611ca41`  
执行环境：Windows PowerShell、Node.js、Next.js 16.3、Chrome + Playwright

## 1. 最终结果

| 检查 | 结果 |
|---|---|
| Unit tests | PASS，99 / 99 |
| TypeScript | PASS |
| Source ESLint | PASS，0 errors，37 existing warnings |
| Production build | PASS |
| Content fact check | PASS |
| Sitemap / hreflang / internal links | PASS |
| Playwright E2E | PASS，260 / 260 |
| Git diff whitespace check | PASS |

## 2. Build

命令：

```powershell
npm run build
```

结果：

- Next.js 16.3 production build 成功。
- 450 个 route-level static entries。
- 444 个 HTML 页面。
- 442 个 sitemap URL。
- 没有新增 URL。
- `clean-rsc.mjs` 正常移除 heavy RSC payload。

产物规模与修复前一致，说明本轮没有通过扩页解决问题。

## 3. Unit Tests

命令：

```powershell
npm test
```

结果：

```text
Test Files  7 passed (7)
Tests       99 passed (99)
```

新增 `src/lib/shape-facts.test.ts` 覆盖：

- flat shape 与 layered shape 的 count semantics。
- Sphere 15 = 482 blocks / 15 layers / first layer 1。
- Dome 15 = 261 blocks / 8 layers / depth 8。
- Torus 21/4 的 outer diameter、tube 参数和实际 5 层。
- 本地化博客不再包含旧数字。

现有 geometry tests 继续覆盖：

- Circle/Oval/Arc outline 与 bounds。
- Sphere/Dome layer 顺序和收缩。
- Torus 对称层和 bounds。
- Ellipsoid 对称层、极点和 depth。

## 4. TypeScript

命令：

```powershell
npx tsc --noEmit
```

结果：PASS，0 errors。

## 5. ESLint

命令：

```powershell
npx eslint src scripts
```

结果：

- 0 errors。
- 37 warnings。
- warning 主要是已有 `<img>` 使用建议和两个未使用变量，没有新增 error。

未把 `npm run lint` 作为本报告唯一门禁，因为仓库默认 lint 会扫描旧的 `.next` / 构建目录；本轮使用明确的 `src scripts` 范围。

## 6. Content Fact Check

命令：

```powershell
npm run test:content
```

最终输出：

```text
Content fact check passed: 444 HTML pages, 51 unique llms URLs, FAQ/metadata/schema checks clean.
```

检查内容：

- 319 个尺寸页 title、H1 中的 dimensions。
- 319 个尺寸页 meta description 存在且不超过 160 字符。
- 319 个尺寸页 canonical 自指。
- shape metadata title 唯一性。
- 全部 JSON-LD 可解析。
- 全部 FAQPage 问题与答案在可见 HTML 中出现。
- `llms.txt` / `llms-full.txt` 内部 URL 目标存在。
- Circle、Oval、Sphere、Dome、Torus、Ellipsoid 的关键 Dataset 数值。
- 旧 `1143`、`570`、`every size from 5 to 256`、`widen to the equator` 等短语禁止回归。

## 7. Sitemap、Canonical、hreflang 和链接

命令：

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

覆盖：

- Sitemap URL 存在性。
- Sitemap 内 hreflang 目标。
- HTML 内 hreflang 目标。
- canonical 自指由 content fact check 额外验证。
- llms 内部 URL 由 content fact check 额外验证。

## 8. Playwright E2E

命令通过 Playwright 使用本机 Chrome：

```powershell
npm run test:e2e
```

最终结果：

```text
total=260 pass=260 fail=0
```

模块覆盖：

| 模块 | 重点 |
|---|---|
| `01-tool-core` | 7 shapes、3 styles、厚度、挖空、滑杆、presets、SVG mode |
| `02-interaction` | Builder、3D preview、全部导出、copy link、query state |
| `03-layout-ux` | Desktop、tablet、mobile、fullscreen、语言切换、防横向溢出 |
| `04-perf` | Circle 512、Sphere 200、Torus 256、Ellipsoid 150、row counts、3D rotate |
| `05-seo-pages` | 7 shape 代表页、canonical、hreflang、description、FAQ、llms、robots、404 |

最终性能结果：

| Case | Avg | Max | 阈值 |
|---|---:|---:|---:|
| Circle 512 drag | 53 ms | 83 ms | < 60 / 120 |
| Circle 300 filled | 149 ms | 329 ms | < 400 / 800 |
| Sphere 200 | 39 ms | 51 ms | < 60 / 120 |
| Torus 256 | 226 ms | 384 ms | < 400 / 800 |
| Ellipsoid 150 | 50 ms | 67 ms | < 60 / 120 |
| Row counts | 55 ms | 68 ms | < 60 |
| 3D rotate | 49 ms | 51 ms | < 100 / 150 |
| Fullscreen drag | 39 ms | 51 ms | < 60 |

说明：

- 早期运行在同一宿主同时存在多个后台应用时出现过 timing-sensitive 失败。
- 最终安静回归没有放宽阈值，全部通过。

## 9. 重点回归

### 7 种形状

- Circle、Oval、Sphere、Dome、Arc、Torus、Ellipsoid 均可生成。
- 交互方块数、层滑杆、3D preview 和导出未出现回归。

### 所有尺寸生成

- 生成器算法函数没有修改。
- 现有 geometry tests 和 E2E 对最大和代表尺寸通过。
- 没有新增或删除 allowlist 尺寸路径。

### 11 个语言版本

- Dictionary schema 保持一致。
- 所有尺寸页继承同一 `{dimensions}` 语义。
- zh、de、fr、pt、ru 等代表路径通过构建和内容检查。

### 博客

- 12 个 de/fr/pt/ru 页面旧数字清零。
- 英文和西班牙语 FAQ schema/visible content 对齐。

### 分享与永久链接

- 现有 share query-state 和 copy link 测试通过。
- 永久链接仍存在已知的 allowlist 兼容风险，已记录为本轮范围外问题。

### 结构化数据

- 全部 JSON-LD 可解析。
- 319 个 Dataset 从统一 facts 生成。
- 366 个 FAQPage 与可见内容一致。

## 10. Git 检查

- 当前分支：`seo-p0-fact-fixes`
- 基线：`611ca41`
- 没有 commit。
- 没有覆盖第一轮 `optimization-report/`、SERP CSV 或其他未跟踪资料。
- 业务代码修改仅限本轮事实、metadata、llms、FAQ、本地化博客和对应测试。

## 11. 尚需后续处理

- 66 个形状中心页仍是孤岛。
- 永久链接与静态 allowlist 未完全统一。
- 非形状页面的 OG 字段未全面补齐。
- 本地化翻译仍需母语审核。
- 实体 `@id`、真实更新时间、Bing/CrUX/原始 GSC 数据仍需后续阶段。
