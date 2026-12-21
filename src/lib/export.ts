import type { Point, ShapeResult } from "@/lib/shapes";
import { subpathLocales } from "@/lib/i18n/locales";

function boundsOf(points: Point[]) {
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const p of points) {
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
  }
  return { minX, maxX, minY, maxY };
}

export function toSVG(points: Point[], color: string, cell = 24): string {
  if (points.length === 0) return "";
  const { minX, maxX, minY, maxY } = boundsOf(points);
  const w = (maxX - minX + 1) * cell;
  const h = (maxY - minY + 1) * cell;
  const rects = points
    .map(
      (p) =>
        `<rect x="${(p.x - minX) * cell}" y="${(p.y - minY) * cell}" width="${cell}" height="${cell}" fill="${color}"/>`
    )
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="#1e293b"/>${rects}</svg>`;
}

export function pointsToCSV(points: Point[]): string {
  return ["x,y", ...points.map((p) => `${p.x},${p.y}`)].join("\n");
}

export function pointsToJSON(points: Point[], meta: Record<string, unknown>): string {
  return JSON.stringify({ ...meta, points }, null, 2);
}

export function blocksText(points: Point[]): string {
  return points.map((p) => `${p.x} ${p.y}`).join("\n");
}

export function setblockText(
  points: Point[],
  cx: number,
  cy: number,
  cz: number,
  layerZ = 0,
  blockId = "stone"
): string {
  const block = `minecraft:${blockId.replace(/-/g, "_")}`;
  return points
    .map((p) => `/setblock ${p.x + cx} ${layerZ + cy} ${p.y + cz} ${block}`)
    .join("\n");
}

export function downloadText(filename: string, text: string, mime: string): void {
  const blob = new Blob([text], { type: mime });
  downloadBlob(filename, blob);
}

export function downloadBlob(filename: string, blob: Blob): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export interface ShareState {
  t: string;
  d?: number;
  w?: number;
  h?: number;
  dp?: number;
  tb?: number;
  s?: string;
  b?: string;
  a?: number;
  g?: number;
  tk?: number;
  in?: number;
  cx?: number;
  cy?: number;
  cz?: number;
  z?: number;
  ly?: number;
}

export function buildShareUrl(state: ShareState): string {
  if (typeof window === "undefined") return "";
  const params = new URLSearchParams();
  params.set("t", state.t);
  if (state.d !== undefined) params.set("d", String(state.d));
  if (state.w !== undefined) params.set("w", String(state.w));
  if (state.h !== undefined) params.set("h", String(state.h));
  if (state.dp !== undefined) params.set("dp", String(state.dp));
  if (state.tb !== undefined) params.set("tb", String(state.tb));
  if (state.s) params.set("s", state.s);
  if (state.b) params.set("b", state.b);
  if (state.a !== undefined) params.set("a", String(state.a));
  if (state.g !== undefined) params.set("g", String(state.g));
  if (state.tk !== undefined) params.set("tk", String(state.tk));
  if (state.in !== undefined) params.set("in", String(state.in));
  if (state.cx !== undefined) params.set("cx", String(state.cx));
  if (state.cy !== undefined) params.set("cy", String(state.cy));
  if (state.cz !== undefined) params.set("cz", String(state.cz));
  if (state.z !== undefined) params.set("z", String(state.z));
  if (state.ly !== undefined) params.set("ly", String(state.ly));
  const first = window.location.pathname.split("/")[1] ?? "";
  const localePrefix = (subpathLocales as readonly string[]).includes(first)
    ? `/${first}`
    : "";
  const url = new URL(`${localePrefix}/`, window.location.origin);
  url.search = params.toString();
  return url.toString();
}

export function renderGridToCanvas(
  points: Point[],
  color: string,
  cell = 24
): HTMLCanvasElement {
  const { minX, maxX, minY, maxY } = boundsOf(points);
  const w = (maxX - minX + 1) * cell;
  const h = (maxY - minY + 1) * cell;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = color;
  for (const p of points) {
    ctx.fillRect((p.x - minX) * cell, (p.y - minY) * cell, cell, cell);
  }
  return canvas;
}

export function downloadGridPng(points: Point[], color: string, filename: string): void {
  const canvas = renderGridToCanvas(points, color);
  canvas.toBlob((blob) => {
    if (blob) downloadBlob(filename, blob);
  }, "image/png");
}

export function shapeExportMeta(shape: ShapeResult): Record<string, unknown> {
  return {
    type: shape.type,
    width: shape.width,
    height: shape.height,
    depth: shape.depth,
    blockCount: shape.blockCount,
    totalBlockCount: shape.totalBlockCount,
  };
}
