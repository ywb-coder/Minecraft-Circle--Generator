# pixelcircle.online 收录与流量提升方案

> 基线时间：2026-11-26
> 数据来源：GSC 网域资源 `pixelcircle.online`、GA4 属性 `pixelcircle.online`
> 相关代码：`src/lib/seo.ts`、`src/app/_seo/shape-page.tsx`、`src/app/(en)/*/[d]/page.tsx`、`src/app/(loc)/[locale]/*/page.tsx`、`src/app/sitemap.ts`

---

## 一、基线

### GSC

| 窗口 | 点击 | 曝光 | CTR | 平均排名 |
|---|---|---|---|---|
| 近 28 天 | 89 | 4,500 | 2.0% | 11.1 |
| 近 3 个月 | 303 | 17,100 | 1.8% | 12.9 |

索引：**已收录 74 / 未收录 3,326**。

未收录的构成（已核对源码 + 线上实测）：

- 约 **2,829** 是主动 `noindex, follow`：`INDEXABLE_SHAPE_PATHS` 白名单只有 29 条，11 语言共 319 个可索引形状页，其余 257×11 全部 noindex。
- 约 **302** 是白名单内但 Google 尚未收录的可索引页（376 − 74）。
- 其余约 **195** 是历史遗留 URL（旧页面 / 变体），非本次重点。

### GA4（近 30 天）

活跃用户 294（+47%）、浏览 1,952（+15.9%）、事件 3,570、平均会话 3 分 37 秒。
来源：direct 178、google organic 111、bing organic 33。

语言表现（首页浏览 / 用户）：EN 511/100、ZH 384/22、RU 272/18、ES 186/29、PL 100/5、PT 90/8、FR 50/2。

### 已排除的技术问题（无需再查）

| 项目 | 实测结果 |
|---|---|
| hreflang | 11 语言 + x-default 完整（HTML 中为 `hrefLang`，大小写不敏感，可解析） |
| canonical | 全部自指 |
| 尾斜杠 | `/circle/15` → 308 → `/circle/15/` |
| http / www | 308 / 301 到 https 裸域 |
| 多语言文案 | tr/it/pl/id/ru 标题描述均为真翻译 |
| robots.txt | 全站 Allow，AI 爬虫已放行，sitemap 已声明 |

**结论：技术层面没有阻断收录的错误。** 302 个缺口属于「已抓取 / 已发现但未收录」，是内容价值与站点权重问题，同时被 2,829 个 noindex 页稀释了抓取预算。

---

## 二、根因

1. **可抓取面 88% 是废页**：3,205 个 URL 里 2,829 个 noindex。noindex 不等于不抓——Google 必须抓下来才读到 noindex，预算被持续消耗。
2. **可索引页同质化**：29 个形状页 × 11 语言，模板一致、正文 400–450 词，差异只在数字和语种。11 个语言版本近乎重复，Google 倾向只留一个。
3. **内链把爬虫往废页送**：`relatedLinks()` 按 ±2 / ±4 直径生成邻居链接，会大量指向 17、19 这类 noindex 页。
4. **没有形状中心页**：`/circle/` 无 index.html，126 个尺寸只能靠邻居链爬，链路深、发现慢。
5. **权重低**：3 个月 303 次点击，说明外链近乎为零。这是 302 个页面上不去的根本原因。

---

## 三、方案总览

| 阶段 | 动作 | 改动量 | 解决 |
|---|---|---|---|
| P0 收口 | 停掉白名单外形状页的生成，内链只指向可索引页 | 中，触及 12 个路由文件 + 1 个 lib | 抓取预算 |
| P1 内容 | 6 个形状中心页 + 29 页内容增强（数据驱动、非模板灌水） | 中高，新增 1 个组件族 | 内容价值 |
| P2 权重 | 外链 10 个 + GSC 手动推送 20 页 + title/desc 重写 | 低，运营为主 | 权重与 CTR |

顺序不能反：先把 376 个页面变成"值得收录的 376 个"，再去要权重，否则外链也救不了 3,205 个页面。

---

## 四、P0：收口可抓取面

### 4.1 只生成白名单内的形状页

`src/lib/seo.ts` 增加派生列表（不改现有导出，避免破坏测试）：

```ts
function indexableNumbers(prefix: string): number[] {
  return [...INDEXABLE_SHAPE_PATHS]
    .filter((p) => p.startsWith(`${prefix}/`))
    .map((p) => Number(p.split("/")[2]))
    .filter((n) => Number.isFinite(n))
    .sort((a, b) => a - b);
}

export const indexableCircleDiameters = indexableNumbers("/circle");
export const indexableSphereDiameters = indexableNumbers("/sphere");
export const indexableDomeDiameters = indexableNumbers("/dome");
```

12 个路由文件的 `generateStaticParams` 从 `circleDiameters.map(...)` 换成白名单列表：

```ts
// src/app/(en)/circle/[d]/page.tsx
import { indexableCircleDiameters } from "@/lib/seo";

export function generateStaticParams() {
  return indexableCircleDiameters.map((d) => ({ d: String(d) }));
}
```

oval / torus / ellipsoid 是多段参数，直接按白名单解析成段数组，不要用 `OVAL_COMBOS` 全量。

**效果**：导出页数 3,205 → 376（−88%）。

### 4.2 处理被删页面的入口

- 输掉尺寸的用户在 `/circle/17/` 会拿到 404。`Localized404.tsx` 已有推荐尺寸链接，改为列出该形状全部可索引尺寸（29 个），保证不空手而归。
- 交互式生成器本身在 `/`（`/?t=circle&d=17`），不依赖静态页，功能不受影响。
- Vercel 侧可对高频旧链接加少量 301（`vercel.json` redirects），但 2,829 条超限，不做全量。

### 4.3 内链只指向可索引页

`shape-page.tsx` 的 `relatedLinks()` 改为在可索引集合内取最近的 4 个：

```ts
function nearestIndexable(all: number[], d: number, count = 4): number[] {
  return all
    .filter((v) => v !== d)
    .sort((a, b) => Math.abs(a - d) - Math.abs(b - d))
    .slice(0, count);
}
```

### 4.4 验收

```bash
npm run build
find out -name index.html | wc -l          # 期望 ≈ 376
grep -o '<loc>' out/sitemap.xml | wc -l    # 期望 376
node check-links.cjs                       # sitemap ↔ 产物一致性
```

再跑一个内链自检：抓取 `out` 下所有 `href="/circle/...`，断言目标都在 `INDEXABLE_SHAPE_PATHS` 内。

**风险**：删页后 2,829 个 URL 返回 404。它们本就 noindex、几乎无自然流量，风险极低；建议单独一个 commit，部署后 2 周看 GSC 的 404 报告是否异常。

---

## 五、P1：内容与结构

### 5.1 新增 6 个形状中心页

`/circle/`、`/sphere/`、`/dome/`、`/oval/`、`/torus/`、`/ellipsoid/`（11 语言同步）。

内容结构：

1. H1 + 一句定义 + 交互工具入口
2. 尺寸总表：直径 / 方块数 / 层数 / 典型用途 / 缩略图（链接到对应子页）
3. 如何选尺寸（3–5 段，回答"15 还是 21"这类真实问题）
4. 常见错误
5. 相关指南链接

中心页的价值：把 29 个子页从首页一级链到（现在首页只链 6 个），同时自己就是"minecraft circle sizes"这类词的落地页。

### 5.2 29 个子页内容增强

不要写 29×11 段人工文案。用 `generateShape()` 已有的真实数据生成唯一内容块：

| 新增区块 | 数据来源 | 为什么唯一 |
|---|---|---|
| 逐层拆解表 | `generateShape(d).layers` | 每个尺寸层数和每层方块数都不同 |
| 材料估算 | 方块数 × 常见材料 | 数值唯一 |
| 相邻尺寸对比 | 上一档 / 下一档的方块数差 | 差值唯一 |
| 建造提示 | 由层宽序列推导（对称性、中心偏移） | 文本随尺寸变化 |

目标正文 700–900 词，且**每个尺寸的数字都不同**——这是 Google 判断"程序化薄内容"和"有用的程序化内容"的分界线。

### 5.3 多语言差异化

- 保持 11 语言，但 title 必须带本地语言的关键词（已做到，继续）。
- 描述里加本地化的使用场景，不要只翻译数字。
- 若某语言 3 个月零点击（当前 PL、FR、ID 接近），考虑该语言只保留首页 + 3 个主力尺寸，其余收掉。

---

## 六、P2：权重与曝光

### 6.1 外链（最高杠杆）

3 个月 303 次点击，本质是权重不足。目标 4 周 10 条真实外链：

1. r/Minecraft、r/Minecraftbuilds 的工具分享贴（先参与再发）
2. Minecraft 论坛（minecraftforum.net）工具帖
3. 各语言对应的社区：西语 MundoTrucos、俄语 Minecraft 论坛
4. 工具目录站：alternativeto、toolify 类
5. 与 Minecraft 蓝图/建筑类博客的客座或引用

`docs/backlink-campaign.md` 已有草稿，按它执行，只补"每月 10 条"的节奏和记录表。

### 6.2 GSC 手动推送

部署 P0/P1 后，对 20 个 URL 逐个「网址检查 → 请求编入索引」（每天约 10 个额度）：

11 个语言首页 + 6 篇英文博客 + `/circle/15/`、`/circle/21/`、`/circle/101/`。

### 6.3 CTR 重写

针对排名 5–9、0 点击的长尾（`21 by 21 circle minecraft`、`33 diameter circle minecraft` 等）：

- 现模板：`Minecraft 15x15 Circle Blueprint — 40 Blocks PNG | CircleGen`
- 建议：把"怎么用"塞进标题，例如 `15x15 Minecraft Circle — 40 Blocks, Layer-by-Layer Chart (Free PNG)`

描述补：适用版本（Java/Bedrock）、是否需要模组、下载格式。

---

## 七、验收指标

| 时间 | 收录 | 28 天点击 | CTR | 备注 |
|---|---|---|---|---|
| 现在 | 74 | 89 | 2.0% | — |
| 部署后 2 周 | 120+ | 90+ | 2.0% | 主要看 404 报告是否干净 |
| 部署后 4 周 | 180+ | 120+ | 2.3% | P1 内容生效 |
| 部署后 8 周 | 300+ | 250+ | 2.6% | 外链 + 中心页起量 |

监控方式：GSC「网页索引编制」看已收录曲线；「效果」按页面看 29 个子页是否开始拿曝光；GA4 看 organic 会话占比是否从 34% 上升。

---

## 八、风险

| 风险 | 应对 |
|---|---|
| 删页导致 404 增多 | 单独 commit，2 周观察；404 页给出可用尺寸 |
| 白名单 29 个尺寸本身选得不对 | 用 GA/GSC 数据复核：把有点击的尺寸（15/33/101）保留，把 3 个月零曝光的换掉 |
| 内容增强被视为堆砌 | 只用真实计算数据，不写"欢迎来到本站"类废话 |
| 外链被判垃圾 | 不做批量目录提交，只做真实参与 + 有价值分享 |

---

## 九、执行清单

- [x] `src/lib/seo.ts` 增加 `indexableCircleDiameters` / `indexableSphereDiameters` / `indexableDomeDiameters` / `indexableOvalPairs` / `indexableTorusCombos` / `indexableEllipsoidCombos`（全部由 `INDEXABLE_SHAPE_PATHS` 派生）
- [x] 12 个形状路由改 `generateStaticParams`
- [x] `shape-page.tsx` 的 `relatedLinks()`、`otherShapeLinks()` 只在白名单内取邻居
- [x] 新增 6 个形状中心页（11 语言，共 66 个 URL）
- [x] 形状页新增「逐行方块表」（圆/椭圆）+「相邻尺寸对比表」（圆/球/穹顶），数据由 `generateShape()` 计算
- [x] `sitemap.ts` 收录中心页：376 → 442
- [x] 补 `seo.test.ts`：白名单派生、邻居只在白名单内、中心页 hreflang 存在性（12 → 17 项）
- [ ] 部署 → 20 个 URL 请求编入索引（需人工在 GSC 操作，工具通道被扩展拦截）
- [ ] 外链 10 条（4 周节奏）
- [ ] 4 周后复盘，决定是否收掉低效语言

### 本轮顺手改的对外口径

`CIRCLEGEN_SPEC.contentPages` 与品牌说明里的 "3,179 页" 已改为 **319**（29 尺寸 × 11 语言），`/about`、`/llms.txt`、`/llms-full.txt` 同步。对外数字必须和实际产物一致，否则 AI 引擎引用一次错数就毁掉整段可信度。

### 未做 / 偏差

- 逐层方块表没有单独再加：3D 页面原本就逐层渲染了 `1: 120 2: 156 …` 的块数序列，重复加表只是噪音。
- 相邻尺寸对比只做单参数形状（圆/球/穹顶）：椭圆/圆环/椭球各自只有 2–4 个变体，对比表没有信息量。
- 外链与 GSC 手动推送属于运营动作，代码侧无法完成。

