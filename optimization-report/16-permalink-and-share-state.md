# 16 Permalink And Share State

日期：2026-12-09

## 1. 修改前

两个独立问题：

1. Copy link 只保存部分状态。
2. Copy permanent link 用旧 combo 列表判断，而不是静态 allowlist。

实际错误示例：

- Sphere 25 显示 permanent link，但 `/sphere/25/` 当前构建返回 404。
- Torus 41/8 显示 permanent link，但不在 allowlist。

修改前 Copy link 未保存：

- Torus tube。
- Ellipsoid depth。
- Outline thickness。
- Inner cutout。
- 世界坐标。
- Zoom。
- 当前 layer。

## 2. 新分享协议

Copy link 现在使用 query-state，并固定回到当前 locale 首页：

```text
/?t=torus&d=33&tb=6&s=outline&b=stone&tk=3&in=0&cx=12&cy=70&cz=-4&z=32&ly=1
```

参数：

| 参数 | 含义 |
|---|---|
| `t` | shape |
| `d` | diameter / outer diameter |
| `w` | width |
| `h` | height |
| `dp` | ellipsoid depth |
| `tb` | torus tube |
| `s` | style |
| `b` | block |
| `a` | arc start |
| `g` | arc span |
| `tk` | outline thickness |
| `in` | inner cutout |
| `cx/cy/cz` | world coordinates |
| `z` | zoom |
| `ly` | selected layer |

Locale 规则：

- English 使用 `/`。
- de/fr 等本地路径使用 `/de/`、`/fr/` 等。
- 分享 URL 不误把 `/circle/15/` 的第一段当成 locale。

## 3. 永久链接规则

新增纯函数：

- `staticShapePathFor()` in `src/lib/seo.ts`

规则：

- style 必须是 `outline`。
- 生成 path 必须存在于 `INDEXABLE_SHAPE_PATHS`。
- Arc 永远没有静态永久链接。
- 非 allowlist 组合不显示按钮。

修复后：

- Circle 15：可显示。
- Circle filled：不显示。
- Sphere 25：不显示。
- Torus 21/4：可显示。
- Torus 41/8：不显示。

这样不会把用户导向一个看起来永久、实际 404 的静态路径。

## 4. 修改文件

- `src/lib/seo.ts`
- `src/lib/share-links.test.ts`
- `src/lib/export.ts`
- `src/components/tool/CircleTool.tsx`
- `scripts/e2e/02-interaction.js`

## 5. 验证

单元测试覆盖：

- allowlist 内 Circle、Torus。
- allowlist 外 Sphere 25、Circle 13、Torus 41/8。
- Arc。
- non-outline style。

Playwright 覆盖：

- Copy link 包含全部状态参数。
- 打开分享 URL 后再次复制，query state 一致。
- French 分享 URL 保持在 `/fr/`。
- 不存在静态页时不显示 Permanent link。

最终结果：

- `02-interaction`：44 / 44。
- Full E2E：271 / 271。

## 6. 遗留

- 已分发到用户手中的旧 404 永久链接无法由前端自动修复。
- 如果以后增加新的静态尺寸页，应只修改统一 allowlist。
