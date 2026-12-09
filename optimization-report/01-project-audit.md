# 01 Project Audit

审计日期：2026-12-09  
审计对象：`E:\myselfProject\mc\circle-generator` 与 `https://pixelcircle.online/`  
当前提交：`611ca417bed099f49636b397487f3c526629e2ef`

## 1. 技术架构

| 项目 | 实际实现 |
|---|---|
| 框架 | Next.js 16.3.0，App Router |
| UI | React 19.2.8 |
| 语言 | TypeScript 5，严格模式 |
| 样式 | Tailwind CSS 4，本地字体 |
| 渲染 | `output: "export"` 全静态导出 |
| 部署 | Vercel 静态托管，域名 `pixelcircle.online` |
| 后端 | 无业务后端，无数据库，无用户账号 |
| 计算 | 浏览器本地执行几何算法 |
| 国际化 | 11 个 locale，根路径为英文，其余路径为 `/{locale}/` |
| 数据来源 | `src/lib/shapes/*`、`src/lib/seo.ts`、`src/lib/blog-content.ts` |
| 分析 | GA4 客户端注入，当前在页面加载后直接启动 |

关键配置：

- `next.config.ts`：静态导出、尾斜杠、关闭 Next 图片优化。
- `vercel.json`：CSP、HSTS 由 Vercel 提供、`www` 301 到裸域、Google 验证文件 rewrite。
- `src/app/sitemap.ts`：生成 442 条 sitemap URL 和完整 hreflang。
- `src/app/robots.ts`：允许全站和多个 AI crawler，声明 sitemap。

## 2. 页面与渲染方式

构建输出：

- Next 生成静态页面：450 个路由级条目。
- 实际 HTML 页面：444 个 `index.html`。
- Sitemap URL：442 个，不包含两个 noindex 404 页面。
- 所有核心内容都在初始 HTML 中，不依赖客户端 JavaScript 才能读取。

页面构成：

| 类型 | URL 模式 | 构建数 | 说明 |
|---|---|---:|---|
| 首页 | `/`、`/{locale}/` | 11 | 完整工具、FAQ、对比、来源 |
| 形状中心页 | `/{shape}/`、`/{locale}/{shape}/` | 66 | 6 种形状 × 11 语言 |
| 尺寸蓝图页 | `/{shape}/{size}/` 等 | 319 | 29 个允许索引尺寸 × 11 语言 |
| 博客索引 | `/blog/`、`/{locale}/blog/` | 6 | en、es、de、fr、pt、ru |
| 博客文章 | `/blog/{slug}/`、本地化 slug | 36 | 6 篇文章 × 6 个发布语言 |
| 信任页 | `/about/`、`/contact/`、`/privacy/`、`/terms/` | 4 | 仅英文 |
| 404 | `/404/`、`/_not-found/` | 2 | noindex |

总计：`11 + 66 + 319 + 42 + 4 + 2 = 444`。

## 3. 产品能力

当前代码实际支持 7 种图形：

- Circle
- Oval
- Sphere
- Dome
- Arc
- Torus
- Ellipsoid

当前代码实际支持 3 种平面样式：

- Outline
- Chart
- Filled

交互能力：

- 尺寸、样式、图形切换。
- 2D 蓝图网格、坐标和逐行数量。
- 自定义 Canvas 等距预览，支持拖拽旋转。
- Layer slider 和逐层切片。
- Builder mode：Next、Prev、自动播放、点击标记。
- PNG、SVG、CSV、JSON 下载。
- 复制方块坐标和 `/setblock` 命令。
- 分享 URL 和尺寸页永久链接。
- 11 种界面语言。
- 移动端分栏切换为 Controls、Preview、Export。

功能限制与确认：

- Circle 输入范围是 3 到 512，但静态尺寸页只允许 29 个白名单路径。
- Sphere/Dome 输入上限是 128，而部分宣传文案写成 256。
- Oval 页面显示“厚度”滑杆，但 `generateShape()` 的 oval 分支没有使用 `thickness`，该控件不改变结果。
- 分享链接只保存 `t/d/w/h/s/b/a/g`，不保存 torus 管径 `tb`、ellipsoid 深度 `dp`、厚度、挖空、坐标和层索引。
- “复制永久链接”按钮仍会为未生成的白名单外尺寸提供链接。线上实测 `/torus/41/8/` 和 `/ellipsoid/25/17/11/` 返回 404。

## 4. 几何与数据一致性

统一计算入口是：

```text
src/lib/shapes/index.ts :: generateShape()
```

实际计算值：

| 形状 | 参数 | 结果 |
|---|---|---:|
| Circle outline | 15 | 40 blocks |
| Circle filled | 21 | 333 blocks |
| Circle filled | 33 | 833 blocks |
| Circle filled | 101 | 7,957 blocks |
| Sphere | 15 | 15 layers，482 blocks |
| Dome | 15 | 8 layers，261 blocks |

发现的数据冲突：

- `src/lib/blog-content.ts` 中 de、fr、pt、ru 的机器翻译文章把 15 直径球体写成 1,143 blocks，把穹顶写成 570 blocks。
- 同一仓库的 `docs/community-content-kit.md` 和 `docs/listing-submission-kit.md` 已记录正确值 482 和 261。
- Oval 和 Ellipsoid 的公开标题、描述使用 width 代替 width × height 或 width × height × depth。
- Torus 标题只显示外径，不显示管径。
- 部分 README 和运营资料仍写 3,100、3,179 或 3,181 个页面，当前实际是 444 个 HTML 页面、319 个尺寸页。
- `/llms.txt` 和 `/llms-full.txt` 含两个不在 sitemap 或产物中的链接。

## 5. 构建与测试基线

| 检查 | 结果 | 说明 |
|---|---|---|
| `npm ci` | PASS | 安装成功，npm audit 报 17 个风险项 |
| `npm test` | PASS | 6 个文件，95 个测试全部通过 |
| `npm run build` | PASS | 450 个路由级静态条目，444 个 HTML 页面 |
| `npx tsc --noEmit` | 构建后 PASS | 全新安装后、首次 build 前曾因 `PageProps` 未生成而失败 |
| `node check-links.cjs` | PASS | 442 sitemap loc、5,046 hreflang，0 个本地缺失目标 |
| 全站内链扫描 | PASS | 444 页，0 个坏内部目标 |
| `npx eslint src scripts` | PASS with warnings | 0 errors，37 warnings |
| `npm run lint` | FAIL | 扫描 `.next-stale*` 和 `out-*`，产生 4,493 errors、18,208 warnings |
| Playwright E2E | 230 / 231 | 唯一失败是把 `/sphere/33/` 当作仍然存在的 noindex 页 |

测试脚本的状态与实际架构不同：

- `scripts/e2e/05-seo-pages.js` 仍期望 `/sphere/33/` 返回 200 + noindex。
- 当前代码只生成 allowlist 中的 29 个尺寸页，其他尺寸返回 404。
- 这不是运行时回归，而是测试未随 2026-11-26 的 crawl-surface 收口一起更新。

## 6. 性能与移动端

线上 Lighthouse，移动端：

| 页面 | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|
| 首页 | 0.93 | 1.00 | 1.00 | 1.00 | 1.1 s | 0 | 310 ms |
| `/circle/15/` | 0.93 | 1.00 | 1.00 | 1.00 | 1.0 s | 0 | 300 ms |
| 英文圆指南 | 0.95 | 1.00 | 1.00 | 1.00 | 1.0 s | 0 | 250 ms |

线上 Lighthouse，桌面首页：

- Performance：0.84
- LCP：1.2 s
- CLS：0
- TBT：260 ms
- TTI：4.7 s

Playwright 视口测试：

- 1440 × 900 与 390 × 844 均无横向溢出。
- 首页、英文尺寸页、西班牙语首页均无控制台错误。
- 移动端主要控件可用。

结论：CWV 的实验室指标总体良好，LCP 和 CLS 通过；交互阶段仍可优化，TBT 为 250 到 310 ms，高于理想值 200 ms。真实 INP 需要 CrUX 或 Search Console 字段数据。

## 7. 最新 GA4 数据快照

用户提供的数据位于：

- `E:\myselfProject\mc\分析数据\报告概况.csv`
- `E:\myselfProject\mc\分析数据\了解网站和_或应用流量概览.csv`
- `E:\myselfProject\mc\分析数据\流量获取情况_带来会话的主渠道组（默认渠道组）.csv`
- `E:\myselfProject\mc\分析数据\网页和屏幕_网页路径和屏幕类.csv`
- `E:\myselfProject\mc\分析数据\受众特征详情_国家_地区.csv`
- `E:\myselfProject\mc\分析数据\事件_事件名称.csv`
- `E:\myselfProject\mc\分析数据\查询_Google_搜索自然查询.csv`
- `E:\myselfProject\mc\分析数据\Google_自然搜索流量_着陆页_+_查询字符串.csv`
- `E:\myselfProject\mc\分析数据\查看用户互动度和留存率概览.csv`

窗口：2026-11-09 至 2026-12-06。

| 指标 | 值 |
|---|---:|
| 活跃用户 | 569 |
| 新用户 | 565 |
| 事件数 | 4,289 |
| 活跃用户平均互动时长 | 32.12 秒 |
| Page views | 2,114 |
| Sessions | 684 |

渠道：

| 渠道 | Sessions | Engaged rate | 平均互动时长 |
|---|---:|---:|---:|
| Direct | 497 | 8.65% | 7.2 s |
| Organic Search | 176 | 51.14% | 68.8 s |
| AI Assistant | 6 | 100% | 415.8 s |
| Unassigned | 3 | 0% | 29.3 s |
| Referral | 2 | 50% | 0.5 s |

重要异常：

- Singapore 有 365 active users，占全部用户的 64%。
- Singapore 的 engaged sessions 为 0，平均互动时间为 0。
- 全站 Direct 会话 497，但 engaged rate 只有 8.65%。
- 这说明新加坡 Direct 流量很可能包含机器人、测试、数据中心或错误归因，不能把 569 active users 全部当成有效用户。

更可信的信号：

- Organic Search 的 176 sessions 有 51.14% engaged rate 和 68.8 秒互动时长。
- AI Assistant 只有 6 sessions，但 100% engaged，平均 415.8 秒，值得持续观测但样本太小。
- 事件系统已生效：`shape_change` 164 次、`tab_view` 160 次、`download_png` 30 次、`copy_setblock` 17 次。
- 所有事件的关键事件数和收入都是 0，说明尚未定义转化。

数据窗口跨越了 2026-11-26 的可抓取面收口，因此报告里同时出现 `/circle/13/`、`/torus/41/8/` 等旧路径。不能把这些历史路径当作当前可访问页面。

详细分析见 `analytics/measurement-plan.md`。

## 8. 依赖与工程风险

- `npm audit`：9 moderate、6 high、2 critical。
- 直接依赖 `next@16.3.0` 命中多个安全公告，审计建议升级到 `16.5.1` 或更高。
- 该项目使用静态导出，许多 Next 服务端漏洞不直接暴露在生产静态文件上，但开发环境和构建链路仍需要升级。
- `npm run lint` 没有忽略 `/.next-*` 和 `/out-*`，CI 会误扫构建快照。
- 现存 37 个 lint warnings 主要是 `<img>`，另有未使用 import。

## 9. 做得好的部分

- 静态 HTML 输出完整，未把正文和 metadata 交给客户端渲染。
- canonical 全部自指，尾斜杠统一，`www` 和 HTTP 都能正确跳转到 HTTPS 裸域。
- 11 种语言的 HTML `lang`、hreflang 和 x-default 结构完整。
- sitemap 中 442 条 URL 线上全部返回 200，没有重复 `<loc>`。
- 404 页面有本地化提示和可继续进入的链接。
- 所有图片均有 alt 文本。
- 1,814 个 JSON-LD 块均可正常解析。
- 线上桌面和移动端 SEO、Accessibility、Best Practices Lighthouse 分数均为 1.00。

## 10. 总体判断

这是一个架构清晰、静态输出完整、工具能力强的项目。当前最严重的问题不是框架或渲染，而是“公开事实”没有统一数据源：页面元数据、机器翻译博客、`llms.txt`、运营资料和永久链接对同一产品给出了不同数字和不同 URL 集合。

在修复这些问题前，不建议继续增加程序化页面数量。
