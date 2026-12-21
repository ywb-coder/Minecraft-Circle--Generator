import { memo } from "react";
import type { Point } from "@/lib/shapes";
import { gridRowY, gridTopY } from "@/lib/grid";

function BlueprintGridBase({
  points,
  sizeW,
  sizeH,
  color,
  label,
  cellMaxWidth = 24,
  highlight,
  context,
  interactive = false,
  placedKeys,
  onCellClick,
  showCoords = false,
  rowCounts = false,
  zoom = 24,
}: {
  points: Point[];
  sizeW: number;
  sizeH: number;
  color: string;
  label?: string;
  cellMaxWidth?: number;
  highlight?: Point | null;
  context?: Point[];
  interactive?: boolean;
  placedKeys?: Set<string>;
  onCellClick?: (x: number, y: number) => void;
  showCoords?: boolean;
  rowCounts?: boolean;
  zoom?: number;
}) {
  const set = new Set(points.map((p) => `${p.x},${p.y}`));
  const contextSet = context ? new Set(context.map((p) => `${p.x},${p.y}`)) : null;
  const highlightKey = highlight ? `${highlight.x},${highlight.y}` : null;
  const cells: { x: number; y: number; on: boolean }[] = [];
  for (let y = sizeH - 1; y >= 0; y--) {
    for (let x = 0; x < sizeW; x++) {
      const px = x - Math.floor(sizeW / 2);
      const py = y - Math.floor(sizeH / 2);
      cells.push({ x: px, y: py, on: set.has(`${px},${py}`) });
    }
  }

  const svgMode = sizeW * sizeH > 2048;
  const scale = zoom ? zoom / 24 : 1;
  if (svgMode) {
    const cell = Math.max(1, Math.min(24, Math.floor(448 / sizeW)));
    const ox = Math.floor(sizeW / 2);
    const gw = sizeW * cell;
    const gh = sizeH * cell;
    // Gutters for labels: left (y coords), top (x coords), right (row counts)
    const gx = showCoords ? 28 : 0;
    const gy = showCoords ? 18 : 0;
    const gxr = rowCounts ? 34 : 0;
    const rowCountsMap: Record<number, number> = {};
    if (rowCounts) {
      for (const p of points) {
        rowCountsMap[p.y] = (rowCountsMap[p.y] ?? 0) + 1;
      }
    }
    let gridD = "";
    for (let i = 0; i <= sizeW; i++) gridD += `M${i * cell} 0V${gh}`;
    for (let j = 0; j <= sizeH; j++) gridD += `M0 ${j * cell}H${gw}`;
    const topY = gridTopY(sizeH);
    const pathFor = (pts: Point[]) => {
      let d = "";
      for (const p of pts) {
        const x = (p.x + ox) * cell;
        const y = (topY - p.y) * cell;
        d += `M${x} ${y}h${cell}v${cell}h-${cell}z`;
      }
      return d;
    };
    const labelFont = '"VT323", ui-monospace, monospace';
    return (
      <div
        aria-label={label}
        className="mc-panel-inset pixel-corners block w-full overflow-auto p-2"
      >
        <svg
          width={gw + gx + gxr}
          height={gh + gy}
          viewBox={`${-gx} ${-gy} ${gw + gx + gxr} ${gh + gy}`}
          className="mx-auto block h-auto"
          style={{ width: `${Math.round(scale * 100)}%`, maxWidth: "none" }}
        >
          <path d={gridD} stroke="rgba(148,163,184,0.18)" strokeWidth={1} fill="none" />
          {context ? (
            <path d={pathFor(context)} fill="rgba(251,191,36,0.25)" />
          ) : null}
          <path d={pathFor(points)} fill={color} />
          {showCoords && (
            <g
              fill="#8296b0"
              fontSize={12}
              fontFamily={labelFont}
              dominantBaseline="central"
            >
              {Array.from({ length: sizeW }, (_, i) => (
                <text key={i} x={i * cell + cell / 2} y={-9} textAnchor="middle">
                  {i - ox}
                </text>
              ))}
              {Array.from({ length: sizeH }, (_, j) => (
                <text key={j} x={-10} y={j * cell + cell / 2} textAnchor="end">
                  {topY - j}
                </text>
              ))}
            </g>
          )}
          {rowCounts && (
            <g
              fill="#fbbf24"
              fontSize={12}
              fontFamily={labelFont}
              dominantBaseline="central"
            >
              {Array.from({ length: sizeH }, (_, j) => (
                <text key={j} x={gw + 6} y={j * cell + cell / 2} textAnchor="start">
                  {rowCountsMap[topY - j] ?? 0}
                </text>
              ))}
            </g>
          )}
        </svg>
      </div>
    );
  }

  const rowCountsMap: Record<number, number> = {};
  if (rowCounts) {
    for (const p of points) {
      rowCountsMap[p.y] = (rowCountsMap[p.y] ?? 0) + 1;
    }
  }

  return (
    <div
      aria-label={label}
      className="mc-panel-inset pixel-corners block w-full overflow-auto p-2"
    >
      <div
        className="blueprint-frame"
        style={{
          display: "grid",
          gridTemplateColumns: showCoords
            ? "auto minmax(0, 1fr) auto"
            : "minmax(0, 1fr) auto",
          gridTemplateRows: "auto 1fr",
          rowGap: showCoords ? 4 : 0,
          columnGap: 4,
          width: `${Math.round(scale * 100)}%`,
          minWidth: "100%",
          alignItems: "start",
        }}
      >
        {showCoords && (
          <div className="flex flex-col" style={{ gridRow: 2, gridColumn: 1 }}>
            {cells
              .filter((_, i) => i % sizeW === 0)
              .map((c, row) => (
                <span
                  key={row}
                  className="flex min-h-0 min-w-7 flex-1 items-center justify-end pr-1 font-terminal text-[10px] leading-none text-muted"
                >
                  {c.y}
                </span>
              ))}
          </div>
        )}
        {showCoords && (
          <div className="flex" style={{ gridRow: 1, gridColumn: 2 }}>
            {cells.slice(0, sizeW).map((c) => (
              <span
                key={c.x}
                className="flex min-w-0 flex-1 items-center justify-center font-terminal text-[10px] leading-none text-muted"
              >
                {c.x}
              </span>
            ))}
          </div>
        )}
        <div
          className="grid"
          style={{
            gridTemplateColumns: `repeat(${sizeW}, minmax(0, 1fr))`,
            gap: 1,
            width: "100%",
            maxWidth: sizeW * cellMaxWidth,
            gridRow: 2,
            gridColumn: showCoords ? 2 : 1,
            alignSelf: "start",
          }}
        >
          {cells.map((c) => {
            const key = `${c.x},${c.y}`;
            const isHighlight = highlightKey === key;
            const isPlaced = placedKeys?.has(key) ?? false;
            const isContext = contextSet?.has(key) ?? false;
            return (
              <div
                key={key}
                title={key}
                onClick={interactive && onCellClick ? () => onCellClick(c.x, c.y) : undefined}
                className="aspect-square w-full"
                style={{
                  background: c.on ? color : isContext ? "rgba(251,191,36,0.25)" : "transparent",
                  border: isPlaced
                    ? "2px solid #4ade80"
                    : isHighlight
                      ? "2px solid var(--accent)"
                      : c.on
                        ? "1px solid rgba(5,13,31,0.9)"
                        : "1px solid rgba(5,13,31,0.55)",
                  cursor: interactive ? "pointer" : undefined,
                }}
              />
            );
          })}
        </div>
        {rowCounts && (
          <div
            className="flex flex-col"
            style={{ gridRow: 2, gridColumn: showCoords ? 3 : 2 }}
          >
            {Array.from({ length: sizeH }, (_, row) => {
              const y = gridRowY(sizeH, row);
              return (
                <span
                  key={row}
                  className="flex min-h-0 min-w-8 flex-1 items-center pl-1 font-terminal text-[10px] leading-none text-accent"
                >
                  {rowCountsMap[y] ?? 0}
                </span>
              );
            })}
          </div>
        )}
        {showCoords && rowCounts && (
          <span className="w-6" style={{ gridRow: 1, gridColumn: 3 }} />
        )}
      </div>
    </div>
  );
}

export default memo(BlueprintGridBase);
