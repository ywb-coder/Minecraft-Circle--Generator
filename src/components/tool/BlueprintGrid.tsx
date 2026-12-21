import { memo } from "react";
import type { Point } from "@/lib/shapes";
import { gridLeftX, gridTopY } from "@/lib/grid";

/**
 * Blueprint grid rendered as a single SVG at every size. The previous DOM
 * grid (aspect-square cells + separate flex label columns) stretched
 * vertically and misaligned row-count labels in narrow viewports: the
 * label column's minimum height (one text line per row) could exceed the
 * grid's width-derived height, so labels distributed over a taller box
 * than the cells and bottom rows fell outside the scroll area. One SVG
 * coordinate system keeps cells square and labels glued to their rows at
 * any diameter or zoom; the wrapper scrolls when zoomed past the panel.
 */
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
  const cell = Math.max(
    1,
    Math.min(cellMaxWidth, Math.floor(448 / Math.max(sizeW, sizeH)))
  );
  const gw = sizeW * cell;
  const gh = sizeH * cell;
  const leftX = gridLeftX(sizeW);
  const topY = gridTopY(sizeH);
  const scale = zoom ? zoom / 24 : 1;

  // Gutters for labels: left (y coords), top (x coords), right (row counts)
  const gx = showCoords ? 30 : 0;
  const gy = showCoords ? 18 : 0;
  const gxr = rowCounts ? 36 : 0;
  const totalW = gw + gx + gxr;
  const totalH = gh + gy;

  const rowCountsMap: Record<number, number> = {};
  if (rowCounts) {
    for (const p of points) {
      rowCountsMap[p.y] = (rowCountsMap[p.y] ?? 0) + 1;
    }
  }

  let gridD = "";
  for (let i = 0; i <= sizeW; i++) gridD += `M${i * cell} 0V${gh}`;
  for (let j = 0; j <= sizeH; j++) gridD += `M0 ${j * cell}H${gw}`;

  const pathFor = (pts: Point[]) => {
    let d = "";
    for (const p of pts) {
      const x = (p.x - leftX) * cell;
      const y = (topY - p.y) * cell;
      d += `M${x} ${y}h${cell}v${cell}h-${cell}z`;
    }
    return d;
  };

  // Thin out labels when cells are too small for one label per row/column,
  // so neighbouring numbers never overlap into an unreadable smear.
  const labelStep = Math.max(1, Math.ceil(14 / cell));
  const labelFont = '"VT323", ui-monospace, monospace';
  const cellXY = (p: Point) => ({
    x: (p.x - leftX) * cell,
    y: (topY - p.y) * cell,
  });

  const interactiveCells =
    interactive && onCellClick && sizeW * sizeH <= 4096;

  return (
    <div
      aria-label={label}
      className="mc-panel-inset pixel-corners block w-full overflow-auto p-2"
    >
      <svg
        width={totalW}
        height={totalH}
        viewBox={`${-gx} ${-gy} ${totalW} ${totalH}`}
        className="mx-auto block h-auto"
        style={{
          // Fit the panel at zoom 24, grow (and scroll) when zoomed in,
          // never upscale past the natural size at default zoom.
          width: `min(${Math.round(scale * 100)}%, ${Math.round(totalW * scale)}px)`,
          maxWidth: "none",
        }}
      >
        <path d={gridD} stroke="rgba(148,163,184,0.18)" strokeWidth={1} fill="none" />
        {context ? <path d={pathFor(context)} fill="rgba(251,191,36,0.25)" /> : null}
        <path d={pathFor(points)} fill={color} />
        {placedKeys && placedKeys.size > 0 ? (
          <path
            d={pathFor(
              [...placedKeys].map((key) => {
                const [x, y] = key.split(",").map(Number);
                return { x, y };
              })
            )}
            fill="none"
            stroke="#4ade80"
            strokeWidth={2}
          />
        ) : null}
        {highlight ? (
          <rect
            {...cellXY(highlight)}
            width={cell}
            height={cell}
            fill="none"
            stroke="var(--accent)"
            strokeWidth={2}
          />
        ) : null}
        {interactiveCells
          ? Array.from({ length: sizeH }, (_, row) =>
              Array.from({ length: sizeW }, (_, col) => {
                const px = leftX + col;
                const py = topY - row;
                return (
                  <rect
                    key={`${px},${py}`}
                    x={col * cell}
                    y={row * cell}
                    width={cell}
                    height={cell}
                    fill="transparent"
                    style={{ cursor: "pointer" }}
                    onClick={() => onCellClick(px, py)}
                  >
                    <title>{`${px},${py}`}</title>
                  </rect>
                );
              })
            )
          : null}
        {showCoords && (
          <g fill="#8296b0" fontSize={12} fontFamily={labelFont} dominantBaseline="central">
            {Array.from({ length: sizeW }, (_, i) =>
              i % labelStep === 0 ? (
                <text key={i} x={i * cell + cell / 2} y={-9} textAnchor="middle">
                  {leftX + i}
                </text>
              ) : null
            )}
            {Array.from({ length: sizeH }, (_, j) =>
              j % labelStep === 0 ? (
                <text key={j} x={-8} y={j * cell + cell / 2} textAnchor="end">
                  {topY - j}
                </text>
              ) : null
            )}
          </g>
        )}
        {rowCounts && (
          <g fill="#fbbf24" fontSize={12} fontFamily={labelFont} dominantBaseline="central">
            {Array.from({ length: sizeH }, (_, j) =>
              j % labelStep === 0 ? (
                <text key={j} x={gw + 6} y={j * cell + cell / 2} textAnchor="start">
                  {rowCountsMap[topY - j] ?? 0}
                </text>
              ) : null
            )}
          </g>
        )}
      </svg>
    </div>
  );
}

export default memo(BlueprintGridBase);
