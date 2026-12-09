# 22 GEO Visibility Baseline

日期：2026-12-09

## 1. 当前状态

目标平台：

- ChatGPT
- Gemini
- Perplexity
- Copilot

本轮无法自动采样：

- 没有四平台 API 凭证。
- 工作区没有稳定的已登录浏览器会话或平台 connector。
- 现有 `scripts/geo-monitor.js` 面向 DeepSeek、豆包等中国平台，不能作为本阶段四平台基线。

因此四平台基线状态为：

```text
BLOCKED: 0 samples
```

没有把旧的中国平台模拟结果转换为 ChatGPT、Gemini、Perplexity 或 Copilot 指标。

## 2. 已建立的固定 Prompt 集

文件：

- `monitoring/geo/prompts.csv`
- `monitoring/geo/results-template.csv`
- `monitoring/geo/README.md`
- `scripts/geo-visibility.mjs`

Prompt 数：29。

分组：

| Category | Prompt examples |
|---|---|
| Brand | PixelCircle 是什么、CircleGen 是否免费 |
| Recommendation | 最好的 Minecraft circle generator、Java/Bedrock、PNG |
| Feature | sphere、dome、oval、layer、torus 生成 |
| Tutorial | block-by-block circle、sphere 逐层、dome 平底 |
| Data | 15/33 circle、21 sphere、15 dome、21x4 torus |
| Comparison | 工具差异、Plotz、Donat Studios |
| Localized | es、fr、ru、de 工具推荐 |

Prompt ID 固定，后续增加时只能追加，不重写旧 ID。

## 3. 每次测试记录

字段：

- 测试日期。
- 平台与可见模型名。
- 国家和 locale。
- 是否登录。
- Prompt ID。
- repeat 次数。
- 原始回答。
- 是否提到 PixelCircle。
- 是否显示 PixelCircle URL。
- 所有被引用 URL。
- 出现的竞争对手。
- factual accuracy。
- 具体事实错误。

平台回答保存在：

```text
monitoring/geo/results/YYYY-MM-DD-<platform>.csv
```

汇总命令：

```powershell
npm run monitor:geo
```

输出：

- `optimization-report/monitoring/geo-latest.json`
- `optimization-report/monitoring/geo-summary.md`

## 4. 区分三种可见性

| 类型 | 定义 | 计入 |
|---|---|---|
| Mention | 回答提到 PixelCircle/CircleGen | mention rate |
| Citation | 回答显示 PixelCircle URL | citation rate |
| Recommendation | 回答明确建议使用该工具 | 单独人工判断 |

普通搜索结果、搜索摘要或“可能有用”的链接不能自动算作品牌引用。

## 5. 人工协议

1. 同一平台使用同一模式。
2. 每条 Prompt 在新会话重复 3 次。
3. 记录日期、地区、语言、登录状态。
4. 原样保存引用 URL。
5. 不修正事实错误，只记录。
6. 不因一次回答得出稳定排名。
7. 月度只比较相同 Prompt 集。

## 6. 当前可用的历史参考

`docs/geo/baseline.json`：

- 日期 2026-10-29。
- 8 个中国平台。
- 160 次内部诊断问题。
- mention rate 25.6%。

限制：

- 来源标记为 diagnosis/simulated collection。
- 平台和 Prompt 集均与当前四平台不同。
- 仅作为历史内部参考，不作为当前 ChatGPT/Gemini/Perplexity/Copilot 基线。

## 7. 当前结果

`npm run monitor:geo`：

```text
status=BLOCKED
prompts=29
samples=0
```

不声明当前：

- AI 提及率。
- AI 引用率。
- 推荐率。
- 各平台排名。
- 任何竞争对手的 AI share of voice。

## 8. 解除 BLOCKED 所需条件

- 允许人工或自动化访问四个平台。
- 固定国家/locale 和登录状态。
- 保留原始回答和引用 URL。
- 至少完成 3 次重复。
- 建立结果 CSV 后运行 monitor。
