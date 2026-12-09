# 13 Data Consistency Report

日期：2026-12-09  
分支：`seo-p0-fact-fixes`

## 1. 权威来源

| 层级 | 文件 | 职责 |
|---|---|---|
| 几何算法 | `src/lib/shapes/index.ts` 和各 shape 模块 | 生成 points、layers、block count 和实际 depth |
| 事实适配层 | `src/lib/shape-facts.ts` | 统一尺寸文本、count semantics、path 和展示事实 |
| URL allowlist | `src/lib/seo.ts` | 决定哪些尺寸路径可索引、可进 sitemap、可进 llms |
| Metadata | `src/app/_seo/shape-page.tsx` | title、description、canonical、OG、H1 和 JSON-LD |
| 博客 | `src/lib/blog-content.ts` | 本地化博客正文和 FAQ |
| 内容门禁 | `scripts/check-content-facts.mjs` | 扫描构建 HTML，验证 metadata、FAQ、Schema 和 llms |

原则：

1. `generateShape()` 是几何算法权威。
2. `getShapeFacts()` 不重新推导几何，只解释算法结果。
3. allowlist 是“可索引 URL”权威，不是生成器能力上限。
4. 页面 metadata、正文、博客和机器可读文件不得自行维护冲突数字。

## 2. 形状与尺寸口径

| Shape | 公开维度文本 | Footprint | 实际 Z-layer depth | Block count 口径 |
|---|---|---:|---:|---|
| Circle | `d x d` | `d x d` | 1 | 单层 outline |
| Oval | `w x h` | `w x h` | 1 | 单层 outline |
| Sphere | `d x d` | `d x d` | 生成层数，15 时为 15 | 所有层总数 |
| Dome | `d x d` | `d x d` | 生成层数，15 时为 8 | 所有层总数 |
| Torus | `outer diameter x tube` | `outer x outer` | 生成层数，21/4 时为 5 | 所有层总数 |
| Ellipsoid | `w x h x depth parameter` | `w x h` | 生成层数，15/11/7 时为 7 | 所有层总数 |
| Arc | `d x d` | `d x d` | 1 | 所选角度内的 outline |

说明：

- Dome 的 `15x15` 是平底基座尺寸，不是垂直高度。
- Dome 15 的垂直层数是 8，JSON-LD 的 `depth` 和 `layerCount` 都是 8。
- Torus 21/4 的 `4` 是 tube 参数，不直接等于生成 Z 层数 5；三个字段分别取 `tubeDiameter=4`、`depth=5`、`layerCount=5`。
- Ellipsoid 的 `7` 是 depth 参数，同时生成 7 层。
- 所有分层形状的 `blockCount` 对外代表所有层的总方块数。

## 3. 关键事实矩阵

构建后 Dataset 实测：

| Route | Dimensions | Depth | Layers | First layer | Total blocks | Other |
|---|---:|---:|---:|---:|---:|---|
| `/circle/15/` | 15x15 | 1 | 0 | 40 | 40 | outline=40 |
| `/oval/15/7/` | 15x7 | 1 | 0 | 42 | 42 | outline=42 |
| `/sphere/15/` | 15x15 | 15 | 15 | 1 | 482 | outline omitted |
| `/dome/15/` | 15x15 | 8 | 8 | 40 | 261 | outline omitted |
| `/torus/21/4/` | 21x4 | 5 | 5 | 56 | 848 | tube=4 |
| `/ellipsoid/15/11/7/` | 15x11x7 | 7 | 7 | 1 | 184 | outline omitted |

这些事实由 `scripts/check-content-facts.mjs` 在构建产物上逐项断言。

## 4. 页面与语言覆盖

| 指标 | 数量 |
|---|---:|
| 生成器支持的 shape 类型 | 7 |
| 可索引 shape paths | 29 |
| locale | 11 |
| 多语言尺寸页 | 319 |
| 构建 HTML | 444 |
| Sitemap URL | 442 |
| Dataset pages | 319 |
| FAQPage pages | 366 |
| FAQ items | 1,168 |

可索引路径拆分：

- Circle：13
- Sphere：5
- Dome：3
- Oval：4
- Torus：2
- Ellipsoid：2
- 合计：29

Arc 在交互生成器中可用，但没有独立可索引尺寸页，因此不计入 29。

## 5. Metadata 一致性

检查结果：

- 319 个尺寸页 title 均包含 URL 对应 dimensions。
- 319 个尺寸页 H1 均包含 URL 对应 dimensions。
- 319 个尺寸页 meta description 均存在且不超过 160 字符。
- 319 个尺寸页 canonical 均等于自身规范 URL。
- 11 个 locale 使用相同的 `{dimensions}` 模板语义，本地化文案保留。
- Turkish title 已与英文标题去重。
- Shape hub 和 shape page 增加 OG `url`、`type`、`title`、`description`。

示例：

| Route | Title 中的维度 |
|---|---|
| `/oval/15/7/` | `15x7` |
| `/ellipsoid/15/11/7/` | `15x11x7` |
| `/torus/21/4/` | `21x4` |

## 6. FAQ 与 Schema 一致性

尺寸页：

- `faqItems` 数组是唯一来源。
- 同一数组渲染可见 H2/H3/答案段落。
- 同一数组生成 FAQPage 的 `mainEntity`。
- FAQ answer 使用相同的 dimensions、block count 和 shape name。

博客：

- 英文 circle-size 博客中，“chart on this page”改为与可见 chart 位置一致。
- 西班牙语博客删除不可由页面当前功能验证的外部承诺，并让问题答案可在可见正文中匹配。

扫描结果：

- 366 个 FAQPage 全部可解析。
- 1,168 条 question/answer 都能在可见 HTML 中匹配。
- 没有 schema-only FAQ。

## 7. 博客事实一致性

受影响页面：

| Locale | Circle sizes | Sphere guide | Dome guide |
|---|---|---|---|
| de | `/de/blog/minecraft-circle-sizes/` | `/de/blog/minecraft-sphere-guide/` | `/de/blog/minecraft-dome-guide/` |
| fr | `/fr/blog/minecraft-circle-sizes/` | `/fr/blog/minecraft-sphere-guide/` | `/fr/blog/minecraft-dome-guide/` |
| pt | `/pt/blog/minecraft-circle-sizes/` | `/pt/blog/minecraft-sphere-guide/` | `/pt/blog/minecraft-dome-guide/` |
| ru | `/ru/blog/minecraft-circle-sizes/` | `/ru/blog/minecraft-sphere-guide/` | `/ru/blog/minecraft-dome-guide/` |

验证：

- 12 / 12 页面不再包含 `1143` 或 `570`。
- 12 / 12 页面保留本地化句式。
- 数字来自 `getShapeFacts()`，不是跨语言复制英文段落。

## 8. `llms.txt` 一致性

检查结果：

- 两个 llms 文件共 51 个唯一内部 URL。
- 0 个内部 URL 指向缺失文件。
- Torus 示例为 `/torus/21/4/`。
- Ellipsoid 示例为 `/ellipsoid/15/11/7/`。
- 声明明确写出 29 个可索引 path 和 319 个多语言尺寸页。
- 额外尺寸数据明确标注为 generator data，不是独立 URL。
- 7 个 shape 的英文定义直接来自 `SHAPE_DEFINITIONS`。

## 9. 已知内容风险

- 这次统一的是算法事实和已有页面表达，不代表 de、fr、pt、ru 的翻译质量已通过母语审核。
- `llms.txt` 是机器可读辅助文件，不保证 AI 引用或排名。
- Schema 语法有效和 Schema 与可见内容一致，不等同于 Google rich result 资格。
- 本轮没有把 319 个尺寸页扩展到更多尺寸，也没有删减现有 allowlist。

## 10. 可复现验证

```powershell
npm test
npx tsc --noEmit
npx eslint src scripts
npm run build
npm run test:content
node check-links.cjs
npm run test:e2e
```

最终结果见 `14-p0-test-report.md`。
