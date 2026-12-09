# 23 Shape Hub Content Audit

日期：2026-12-09

## 1. 审计范围

- 6 shapes × 11 locales = 66 hubs。
- 审计源码模板和构建后的 66 个 HTML。
- 数据来自 `ShapeFacts`、本地化 dictionaries 和实际 indexable size lists。

审计快照：

- `optimization-report/shape-hub-content.before.json`
- `optimization-report/shape-hub-content.after.json`

脚本：

```powershell
npm run audit:hubs
```

## 2. 修改前

| 指标 | 值 |
|---|---:|
| Pages | 66 |
| Average visible characters | 682 |
| Minimum | 389 |
| Maximum | 940 |

修改前页面主要由：

- H1。
- 本地化 intro。
- 工具按钮。
- 可索引尺寸表。
- JSON-LD。

缺口：

- 只列尺寸，没有解释如何构建该形状。
- 没有把示例尺寸和实际块数转成可引用事实。
- 没有形状特定的规划提示。
- 不同 locale 重复同一套表格结构。

## 3. 修改方案

`src/app/_seo/shape-hub.tsx` 现在从现有本地化数据组合：

1. `ShapeFacts` 生成一个真实示例尺寸。
2. `perSize.definition` 输出“该尺寸使用多少块”的完整句子。
3. `materials.note[shape]` 输出形状特定的规划提示。
4. `stepsByShape[shape]` 输出 5 步建造方法。
5. `usageIntro` 把示例与用途连接。
6. 继续保留尺寸表、工具入口和相关指南。

没有新写一套手填尺寸数字，也没有改核心几何算法。

## 4. 每种形状的样板

| Shape | 示例 | Blocks | 页面内容重点 |
|---|---:|---:|---|
| Circle | 21×21 | 56 | 中心、四轴、镜像四象限 |
| Sphere | 21×21 | 随算法计算 | 赤道、上下半球、临时中柱 |
| Dome | 21×21 | 随算法计算 | 全基环、逐层缩小、顶部封口 |
| Oval | 21×9 | 随算法计算 | 长短轴、四象限、旋转适配 |
| Torus | 21×4 | 随算法计算 | 内环孔、tube 截面、等厚检查 |
| Ellipsoid | 15×11×7 | 随算法计算 | 三轴、深度环、顶部收缩 |

表中的实际数值仍以构建后的 Dataset 和可见正文为准。

## 5. 修改后

| 指标 | 修改前 | 修改后 |
|---|---:|---:|
| Pages | 66 | 66 |
| Average visible characters | 682 | 1,264 |
| Minimum | 389 | 568 |
| Maximum | 940 | 1,633 |

每页现在至少有：

- 1 个尺寸表。
- 3–4 个 H2。
- 5 个建造步骤。
- 真实尺寸示例和 block count 语句。
- 形状特定规划提示。

## 6. 重复度检查

- 66 个 title 无重复。
- 66 个 meta description 无重复。
- 尺寸表由 allowlist 生成。
- 建造步骤来自本地化 `stepsByShape`，按形状区分。
- 同一语言内的正文仍有模板骨架，但示例、步骤和数据不同。

## 7. 质量判断

改善：

- 从“尺寸目录”变成“尺寸目录 + 选择事实 + 建造步骤”。
- 更便于 AI 摘取“某个 shape 怎么建”和“示例尺寸用多少块”。
- 66 个 hub 都获得内容增量，没有只优化英语。

仍未达到：

- 每种形状缺少独立项目案例或实拍建造图。
- 没有真实用户问题库。
- 没有经过母语者审核的非英语段落。
- 没有 Common Mistakes 的独立、经验证内容。

## 8. 下一步内容实验

先只对流量/展示更高的 Circle、Sphere、Dome hubs 增加：

- 尺寸选择表。
- 常见错误。
- 真实 blueprint 示例图。
- 与工具和尺寸页的上下文链接。

连续观察 4 个完整周后再决定是否推广到全部形状。
