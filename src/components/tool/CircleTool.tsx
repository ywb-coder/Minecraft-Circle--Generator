"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { getBlock } from "@/lib/blocks";
import { trackEvent, type AnalyticsParams } from "@/lib/analytics";
import {
  blocksText,
  buildShareUrl,
  downloadBlob,
  downloadGridPng,
  downloadText,
  pointsToCSV,
  pointsToJSON,
  setblockText,
  shapeExportMeta,
  toSVG,
} from "@/lib/export";
import { buildLitematicNbt, buildSchemNbt, gzipBytes } from "@/lib/schematic";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { subpathLocales } from "@/lib/i18n/locales";
import { staticShapePathFor } from "@/lib/seo";
import {
  generateShape,
  outlineCircle,
  shapeLimits,
  type CircleStyle,
  type ShapeType,
} from "@/lib/shapes";
import BlockPalette from "./BlockPalette";
import BlueprintGrid from "./BlueprintGrid";
import BuildOrderBar from "./BuildOrderBar";
import IsoPreview from "./IsoPreview";
import LayerStack from "./LayerStack";
import ShapeControls from "./ShapeControls";
import SizeGuideTable from "./SizeGuideTable";
import { clamp, DEFAULT_STATE, normalizeToolState, toInt, type ToolState } from "./tool-state";
import { interpolate } from "@/lib/i18n/format";

type Tab = "blueprint" | "preview" | "build";
type MobileTab = "controls" | "preview" | "export";

const TABS: Tab[] = ["blueprint", "preview", "build"];
const SHAPE_TYPES: ShapeType[] = [
  "circle",
  "oval",
  "sphere",
  "dome",
  "arc",
  "torus",
  "ellipsoid",
];
const STYLES: CircleStyle[] = ["outline", "chart", "filled"];
const STORAGE_KEY = "cg-tool-state-v1";

function stateFromUrl(): ToolState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  const params = new URLSearchParams(window.location.search);
  const next: ToolState = { ...DEFAULT_STATE };
  const t = params.get("t");
  if (t && (SHAPE_TYPES as string[]).includes(t)) next.type = t as ShapeType;
  const limits = shapeLimits[next.type];
  next.d = clamp(toInt(params.get("d"), next.d), limits.min, limits.max);
  next.w = clamp(toInt(params.get("w"), next.w), limits.min, limits.max);
  next.h = clamp(toInt(params.get("h"), next.h), limits.min, limits.max);
  const s = params.get("s");
  if (s && (STYLES as string[]).includes(s)) next.style = s as CircleStyle;
  const b = params.get("b");
  if (b && getBlock(b).id === b) next.block = b;
  next.start = clamp(toInt(params.get("a"), next.start), 0, 359);
  next.span = clamp(toInt(params.get("g"), next.span), 0, 359);
  next.thickness = clamp(toInt(params.get("tk"), next.thickness), 1, 6);
  next.inner = clamp(toInt(params.get("in"), next.inner), 0, 510);
  next.centerX = toInt(params.get("cx"), next.centerX);
  next.centerY = toInt(params.get("cy"), next.centerY);
  next.centerZ = toInt(params.get("cz"), next.centerZ);
  next.t = clamp(toInt(params.get("tb"), next.t), 1, 64);
  next.dp = clamp(toInt(params.get("dp"), next.dp), 5, 256);
  next.zoom = clamp(toInt(params.get("z"), next.zoom), 8, 48);
  next.layerIndex = clamp(toInt(params.get("ly"), next.layerIndex), 0, 127);
  return normalizeToolState(next);
}

function mergeSaved(saved: Partial<ToolState> | null, next: ToolState): ToolState {
  if (!saved) return next;
  const merged = { ...next };
  const fromUrl = new Set([
    "type",
    "d",
    "w",
    "h",
    "dp",
    "t",
    "thickness",
    "inner",
    "style",
    "block",
    "start",
    "span",
    "zoom",
    "layerIndex",
    "centerX",
    "centerY",
    "centerZ",
  ]);
  (Object.keys(saved) as (keyof ToolState)[]).forEach((key) => {
    if (fromUrl.has(key)) return;
    const value = saved[key];
    if (value === undefined) return;
    if (key === "placed" && Array.isArray(value)) {
      merged.placed = value as string[];
    } else if (typeof value === "boolean" || typeof value === "number" || typeof value === "string") {
      (merged as Record<string, unknown>)[key] = value;
    }
  });
  return merged;
}

export default function CircleTool({ dict }: { dict: Dictionary }) {
  const [state, setState] = useState<ToolState>(DEFAULT_STATE);
  const [tab, setTab] = useState<Tab>("blueprint");
  const [mobileTab, setMobileTab] = useState<MobileTab>("controls");
  const [orderIndex, setOrderIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [showAllLayers, setShowAllLayers] = useState(false);
  const toastTimer = useRef<number | undefined>(undefined);
  const skipFirstWrite = useRef(true);

  useEffect(() => {
    const id = window.setTimeout(() => {
      const fromUrl = stateFromUrl();
      let saved: Partial<ToolState> | null = null;
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) saved = JSON.parse(raw) as Partial<ToolState>;
      } catch {
        saved = null;
      }
      setState(normalizeToolState(mergeSaved(saved, fromUrl)));
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (skipFirstWrite.current) {
      skipFirstWrite.current = false;
      return;
    }
    const id = window.setTimeout(() => {
      const params = new URLSearchParams();
      params.set("t", state.type);
      params.set("d", String(state.d));
      params.set("w", String(state.w));
      params.set("h", String(state.h));
      params.set("s", state.style);
      params.set("b", state.block);
      params.set("a", String(state.start));
      params.set("g", String(state.span));
      params.set("tk", String(state.thickness));
      params.set("in", String(state.inner));
      params.set("cx", String(state.centerX));
      params.set("cy", String(state.centerY));
      params.set("cz", String(state.centerZ));
      params.set("tb", String(state.t));
      params.set("dp", String(state.dp));
      params.set("z", String(state.zoom));
      params.set("ly", String(state.layerIndex));
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}?${params.toString()}`
      );
    }, 300);
    return () => window.clearTimeout(id);
  }, [state]);

  useEffect(() => {
    if (skipFirstWrite.current) return;
    const id = window.setTimeout(() => {
      try {
        const persist: Partial<ToolState> = {
          type: state.type,
          d: state.d,
          w: state.w,
          h: state.h,
          dp: state.dp,
          t: state.t,
          thickness: state.thickness,
          inner: state.inner,
          style: state.style,
          block: state.block,
          start: state.start,
          span: state.span,
          centerX: state.centerX,
          centerY: state.centerY,
          centerZ: state.centerZ,
          placed: state.placed,
          showCoords: state.showCoords,
          rowCounts: state.rowCounts,
          zoom: state.zoom,
          layerIndex: state.layerIndex,
          speed: state.speed,
        };
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(persist));
      } catch {
        // storage unavailable
      }
    }, 500);
    return () => window.clearTimeout(id);
  }, [state]);

  const shapeType = state.type;
  const shape = useMemo(() => {
    if (shapeType === "oval") {
      const limits = shapeLimits.oval;
      return generateShape({
        type: "oval",
        w: clamp(state.w, limits.min, limits.max),
        h: clamp(state.h, limits.min, limits.max),
        style: state.style,
        thickness: clamp(state.thickness, 1, 6),
      });
    }
    if (shapeType === "torus") {
      const limits = shapeLimits.torus;
      return generateShape({
        type: "torus",
        d: clamp(state.d, limits.min, limits.max),
        t: clamp(state.t, 1, Math.min(64, clamp(state.d, limits.min, limits.max) - 2)),
        style: state.style,
      });
    }
    if (shapeType === "ellipsoid") {
      const limits = shapeLimits.ellipsoid;
      return generateShape({
        type: "ellipsoid",
        w: clamp(state.w, limits.min, limits.max),
        h: clamp(state.h, limits.min, limits.max),
        dp: clamp(state.dp, limits.min, limits.max),
        style: state.style,
      });
    }
    if (shapeType === "circle" && state.style === "outline") {
      const limits = shapeLimits.circle;
      const d = clamp(state.d, limits.min, limits.max);
      return generateShape({
        type: "circle",
        d,
        style: "outline",
        thickness: clamp(state.thickness, 1, 6),
        inner: state.inner,
      });
    }
    const limits = shapeLimits[shapeType];
    return generateShape({
      type: shapeType,
      d: clamp(state.d, limits.min, limits.max),
      style: state.style,
      start: state.start,
      span: state.span,
      thickness: clamp(state.thickness, 1, 6),
    });
  }, [shapeType, state.d, state.w, state.h, state.dp, state.t, state.thickness, state.inner, state.style, state.start, state.span]);

  const [prevShapeType, setPrevShapeType] = useState(shapeType);
  if (prevShapeType !== shapeType) {
    setPrevShapeType(shapeType);
    setToast(null);
    setShowAllLayers(false);
    if (shape.layers.length > 0) {
      setState((s) => ({
        ...s,
        layerIndex: Math.floor((shape.layers.length - 1) / 2),
      }));
    }
  }

  const layerIndex =
    shape.layers.length > 0
      ? clamp(state.layerIndex, 0, shape.layers.length - 1)
      : 0;
  const points =
    shape.layers.length > 0 ? shape.layers[layerIndex].points : shape.points;
  const blockCount = points.length;
  const color = getBlock(state.block).color;
  const blockId = getBlock(state.block).id;

  // Grid spans the full shape footprint, not the points' bounding box:
  // an arc quadrant's points sit in one corner of the diameter grid, and
  // shrinking the grid to their bbox would shift the coordinate origin
  // and render the arc outside the visible cells.
  const bounds = { sizeW: shape.width, sizeH: shape.height };

  const order = useMemo(
    () =>
      [...points].sort((a, b) => {
        const da = a.x * a.x + a.y * a.y;
        const db = b.x * b.x + b.y * b.y;
        return da - db;
      }),
    [points]
  );

  const safeIndex = Math.min(orderIndex, Math.max(0, order.length - 1));

  useEffect(() => {
    if (!state.playing || order.length === 0) return;
    const id = window.setInterval(() => {
      setOrderIndex((i) => {
        if (i + 1 >= order.length) {
          setState((s) => ({ ...s, playing: false }));
          return i;
        }
        return i + 1;
      });
    }, 1000 / state.speed);
    return () => window.clearInterval(id);
  }, [state.playing, state.speed, order]);

  const handleToggle = () => {
    if (state.playing) {
      setState((s) => ({ ...s, playing: false }));
      trackEvent("builder_play", { playing: false });
    } else {
      if (orderIndex >= order.length - 1) setOrderIndex(0);
      setState((s) => ({ ...s, playing: true }));
      trackEvent("builder_play", { playing: true });
    }
  };

  const handleReset = () => {
    setOrderIndex(0);
    setState((s) => ({ ...s, playing: false }));
  };

  const handleCellClick = useCallback((x: number, y: number) => {
    setState((s) => {
      const key = `${x},${y}`;
      const placed = s.placed.includes(key)
        ? s.placed.filter((k) => k !== key)
        : [...s.placed, key];
      return { ...s, placed };
    });
  }, []);

  const handleNext = () => {
    const current = order[safeIndex];
    if (!current) return;
    const key = `${current.x},${current.y}`;
    setState((s) => ({
      ...s,
      placed: s.placed.includes(key) ? s.placed : [...s.placed, key],
    }));
    setOrderIndex((i) => Math.min(i + 1, order.length - 1));
  };

  const handlePrev = () => {
    const prev = Math.max(0, orderIndex - 1);
    const cell = order[prev];
    if (cell) {
      const key = `${cell.x},${cell.y}`;
      setState((s) => ({
        ...s,
        placed: s.placed.filter((k) => k !== key),
      }));
    }
    setOrderIndex(prev);
  };

  const showToast = (message: string) => {
    window.clearTimeout(toastTimer.current);
    setToast(message);
    toastTimer.current = window.setTimeout(() => setToast(null), 2500);
  };
  const showCopied = () => showToast(dict.tool.copied);
  const showDownloaded = (file: string) =>
    showToast(interpolate(dict.tool.downloaded, { file }));

  const filename = `${state.type}-${
    state.type === "oval" ? `${state.w}x${state.h}` : state.type === "ellipsoid" ? `${state.w}x${state.h}x${state.dp}` : state.type === "torus" ? `${state.d}x${state.t}` : state.d
  }`;

  const copyToClipboard = async (
    text: string,
    event?: string,
    params: AnalyticsParams = {}
  ) => {
    try {
      await navigator.clipboard.writeText(text);
      if (event) trackEvent(event, params);
      showCopied();
    } catch {
      // clipboard unavailable
    }
  };

  const handleSetblock = () =>
    copyToClipboard(
      setblockText(
        points,
        state.centerX,
        state.centerY,
        state.centerZ,
        shape.layers.length > 0 ? shape.layers[layerIndex].z : 0,
        blockId
      ),
      "copy_setblock",
      { shape: state.type, blocks: points.length, all_layers: false }
    );

  const handleSetblockAll = () => {
    if (shape.layers.length === 0) {
      handleSetblock();
      return;
    }
    const all = shape.layers
      .map((layer) =>
        setblockText(
          layer.points,
          state.centerX,
          state.centerY,
          state.centerZ,
          layer.z,
          blockId
        )
      )
      .join("\n");
    const total = shape.layers.reduce((sum, l) => sum + l.points.length, 0);
    copyToClipboard(all, "copy_setblock", {
      shape: state.type,
      blocks: total,
      all_layers: true,
    });
  };

  const handlePng = () => {
    trackEvent("download_png", { shape: state.type, blocks: points.length });
    downloadGridPng(points, color, `${filename}.png`);
    showDownloaded(`${filename}.png`);
  };
  const handleSvg = () => {
    trackEvent("download_svg", { shape: state.type, blocks: points.length });
    downloadText(`${filename}.svg`, toSVG(points, color), "image/svg+xml");
    showDownloaded(`${filename}.svg`);
  };
  const handleCsv = () => {
    trackEvent("download_csv", { shape: state.type, blocks: points.length });
    downloadText(`${filename}.csv`, pointsToCSV(points), "text/csv");
    showDownloaded(`${filename}.csv`);
  };
  const handleJson = () => {
    trackEvent("download_json", { shape: state.type, blocks: points.length });
    downloadText(
      `${filename}.json`,
      pointsToJSON(points, shapeExportMeta(shape)),
      "application/json"
    );
    showDownloaded(`${filename}.json`);
  };
  const handleSchem = async () => {
    trackEvent("download_schem", { shape: state.type, blocks: shape.totalBlockCount });
    downloadBlob(`${filename}.schem`, await gzipBytes(buildSchemNbt(shape, blockId, filename)));
    showDownloaded(`${filename}.schem`);
  };
  const handleLitematic = async () => {
    trackEvent("download_litematic", { shape: state.type, blocks: shape.totalBlockCount });
    downloadBlob(`${filename}.litematic`, await gzipBytes(buildLitematicNbt(shape, blockId, filename)));
    showDownloaded(`${filename}.litematic`);
  };
  const handleCopyBlocks = () =>
    copyToClipboard(blocksText(points), "copy_blocks", {
      shape: state.type,
      blocks: points.length,
    });
  const handleCopyLink = () =>
    copyToClipboard(
      buildShareUrl({
        t: state.type,
        d: state.d,
        w: state.w,
        h: state.h,
        dp: state.dp,
        tb: state.t,
        s: state.style,
        b: state.block,
        a: state.start,
        g: state.span,
        tk: state.thickness,
        in: state.inner,
        cx: state.centerX,
        cy: state.centerY,
        cz: state.centerZ,
        z: state.zoom,
        ly: state.layerIndex,
      }),
      "copy_link"
    );

  const handlePermLink = () => {
    const staticPath = staticShapePathFor(state);
    if (!staticPath) return;
    const seg = window.location.pathname.split("/")[1] ?? "";
    const prefix = (subpathLocales as readonly string[]).includes(seg)
      ? `/${seg}/`
      : "/";
    copyToClipboard(
      `${window.location.origin}${prefix}${staticPath.slice(1)}/`,
      "copy_permlink",
      { shape: state.type }
    );
  };

  const hasStaticPage = staticShapePathFor(state) !== null;

  const placed = state.placed;
  const placedSet = useMemo(() => new Set(placed), [placed]);
  const placedCount = placedSet.size;
  const builderEnabled =
    state.builder && bounds.sizeW * bounds.sizeH <= 2048;

  const controlsPanel = (
    <>
      <ShapeControls
        dict={dict}
        state={state}
        setState={setState}
        onShapeChange={(shape) => trackEvent("shape_change", { shape })}
      />
      <BlockPalette
        value={state.block}
        onChange={(block) => setState((s) => ({ ...s, block }))}
        dict={dict}
      />
    </>
  );

  const zoomControl = (
    <label className="flex w-full items-center gap-2">
      <span className="shrink-0 font-pixel text-[10px] text-muted">{dict.tool.zoom}</span>
      <input
        type="range"
        min={8}
        max={48}
        step={1}
        value={state.zoom}
        onChange={(e) => setState((s) => ({ ...s, zoom: Number(e.target.value) }))}
        className="w-full"
        style={{ accentColor: "var(--accent)" }}
      />
      <span className="w-11 shrink-0 text-right font-terminal text-lg text-accent">
        {Math.round((state.zoom / 24) * 100)}%
      </span>
    </label>
  );

  const previewPanel = (
    <>
      <div className="flex flex-wrap gap-1.5">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => {
              setTab(t);
              trackEvent("tab_view", { tab: t });
            }}
            className={`mc-btn px-3! py-1! ${tab === t ? "mc-btn-selected" : ""}`}
          >
            {dict.tool[t === "build" ? "buildOrder" : t]}
          </button>
        ))}
        <button
          type="button"
          className="mc-btn px-2! py-1!"
          onClick={() => setState((s) => ({ ...s, fullscreen: !s.fullscreen }))}
        >
          {dict.tool.fullscreen}
        </button>
        <button
          type="button"
          className={`mc-btn px-2! py-1! ${state.showCoords ? "mc-btn-selected" : ""}`}
          onClick={() => setState((s) => ({ ...s, showCoords: !s.showCoords }))}
        >
          {dict.tool.showCoords}
        </button>
        <button
          type="button"
          className={`mc-btn px-2! py-1! ${state.rowCounts ? "mc-btn-selected" : ""}`}
          onClick={() => setState((s) => ({ ...s, rowCounts: !s.rowCounts }))}
        >
          {dict.tool.rowCounts}
        </button>
      </div>

      <div className="mc-panel-inset pixel-corners flex flex-col items-center gap-4 p-3">
        {tab === "preview" ? (
          <IsoPreview shape={shape} color={color} label={dict.a11y.isoPreview} />
        ) : tab === "build" ? (
          <>
            <div className="flex w-full flex-wrap items-center gap-2">
              <button
                type="button"
                className={`mc-btn px-2! py-1! ${state.builder ? "mc-btn-selected" : ""}`}
                onClick={() => {
                  const next = !state.builder;
                  setState((s) => ({ ...s, builder: next }));
                  trackEvent("builder_mode", { enabled: next });
                }}
              >
                {dict.tool.builder}
              </button>
              {state.builder && (
                <>
                  <button type="button" className="mc-btn px-2! py-1!" onClick={handlePrev}>
                    {dict.tool.prev}
                  </button>
                  <button type="button" className="mc-btn px-2! py-1!" onClick={handleNext}>
                    {dict.tool.next}
                  </button>
                  <span className="font-terminal text-lg text-accent">
                    {placedCount} / {order.length}
                  </span>
                </>
              )}
            </div>
            {state.builder && !builderEnabled && (
              <p className="font-pixel text-[10px] text-muted">
                {dict.tool.builder} –{dict.tool.blueprint}
              </p>
            )}
            <BlueprintGrid
              points={points}
              sizeW={bounds.sizeW}
              sizeH={bounds.sizeH}
              color={color}
              label={dict.tool.buildOrder}
              highlight={order[safeIndex] ?? null}
              interactive={builderEnabled}
              placedKeys={builderEnabled ? placedSet : undefined}
              onCellClick={builderEnabled ? handleCellClick : undefined}
              showCoords={state.showCoords}
              rowCounts={state.rowCounts}
              zoom={state.zoom}
            />
            {zoomControl}
            <BuildOrderBar
              total={order.length}
              current={Math.min(safeIndex + 1, order.length)}
              playing={state.playing}
              speed={state.speed}
              onToggle={handleToggle}
              onSpeed={(speed) => setState((s) => ({ ...s, speed }))}
              onReset={handleReset}
              dict={dict}
            />
          </>
        ) : (
          <>
            {state.style === "chart" && state.type !== "arc" && (
              <p className="max-w-xl text-center font-pixel text-[10px] leading-relaxed text-muted">
                {dict.tool.chartNote}
              </p>
            )}
            {state.type === "arc" && (
              <p className="max-w-xl text-center font-pixel text-[10px] leading-relaxed text-muted">
                {dict.tool.arcLegend}
              </p>
            )}
            {shape.layers.length > 0 ? (
              <>
              <button
                type="button"
                aria-pressed={showAllLayers}
                className={`mc-btn px-2! py-1! ${showAllLayers ? "mc-btn-selected" : ""}`}
                onClick={() => setShowAllLayers((v) => !v)}
              >
                {dict.tool.allLayers} ({shape.totalBlockCount})
              </button>
              {showAllLayers && (
                <p className="max-w-xl text-center font-terminal text-sm leading-6 text-muted">
                  {shape.layers.map((layer, i) => (
                    <span key={layer.z} className="mx-1 inline-block">
                      {dict.tool.layer} {i + 1}: {layer.points.length}
                    </span>
                  ))}
                </p>
              )}
              <LayerStack
                layers={shape.layers}
                activeIndex={layerIndex}
                color={color}
                dict={dict}
                onSelect={(i) => setState((s) => ({ ...s, layerIndex: i }))}
              />
              </>
            ) : null}
            <BlueprintGrid
              points={points}
              sizeW={bounds.sizeW}
              sizeH={bounds.sizeH}
              color={color}
              label={dict.tool.blueprint}
              context={state.type === "arc" ? outlineCircle(clamp(state.d, shapeLimits.arc.min, shapeLimits.arc.max)) : undefined}
              showCoords={state.showCoords}
              rowCounts={state.rowCounts}
              zoom={state.zoom}
            />
            {zoomControl}
          </>
        )}
        <p className="font-terminal text-3xl text-accent">
          {`${blockCount} ${dict.tool.blocksCount}`}
          {shape.layers.length > 0 && (
            <span className="ml-3 text-xl text-muted">
              {dict.tool.layer} {layerIndex + 1}/{shape.layers.length}
              {layerIndex === Math.floor((shape.layers.length - 1) / 2)
                ? ` (${dict.tool.equator})`
                : ""}{" "}
              · {dict.tool.allLayers}: {shape.totalBlockCount} {dict.tool.blocksCount}
            </span>
          )}
        </p>
      </div>

      {toast && (
        <p role="status" className="font-pixel text-[10px] text-accent">{toast}</p>
      )}

      <div className="flex flex-wrap gap-1.5">
        <button type="button" className="mc-btn mc-btn-primary px-2! py-1!" onClick={handlePng}>
          {dict.tool.exportPng}
        </button>
        <button type="button" className="mc-btn px-2! py-1!" onClick={handleSvg}>
          SVG
        </button>
        <button type="button" className="mc-btn px-2! py-1!" onClick={handleCsv}>
          CSV
        </button>
        <button type="button" className="mc-btn px-2! py-1!" onClick={handleJson}>
          JSON
        </button>
        <button type="button" className="mc-btn px-2! py-1!" onClick={handleSchem}>
          {dict.tool.exportSchem}
        </button>
        <button type="button" className="mc-btn px-2! py-1!" onClick={handleLitematic}>
          {dict.tool.exportLitematic}
        </button>
        <button type="button" className="mc-btn px-2! py-1!" onClick={handleCopyBlocks}>
          {dict.tool.copyBlocks}
        </button>
        <button type="button" className="mc-btn px-2! py-1!" onClick={handleCopyLink}>
          {dict.tool.copyLink}
        </button>
        {hasStaticPage && (
          <button type="button" className="mc-btn px-2! py-1!" onClick={handlePermLink}>
            {dict.tool.permLink}
          </button>
        )}
        <button type="button" className="mc-btn px-2! py-1!" onClick={handleSetblock}>
          {dict.tool.setblock}
        </button>
        {shape.layers.length > 0 && (
          <button type="button" className="mc-btn px-2! py-1!" onClick={handleSetblockAll}>
            {dict.tool.allLayers} ({shape.totalBlockCount})
          </button>
        )}
      </div>

      {!state.fullscreen && <SizeGuideTable dict={dict} />}
    </>
  );

  const exportPanel = (
    <div className="mc-panel-inset pixel-corners flex flex-col gap-4 p-4">
      <p className="font-pixel text-[10px] text-muted">{dict.tool.worldCoords}</p>
      <div className="flex flex-wrap gap-3">
        <button type="button" className="mc-btn mc-btn-primary px-2! py-1!" onClick={handlePng}>
          {dict.tool.exportPng}
        </button>
        <button type="button" className="mc-btn px-2! py-1!" onClick={handleSvg}>
          SVG
        </button>
        <button type="button" className="mc-btn px-2! py-1!" onClick={handleCsv}>
          CSV
        </button>
        <button type="button" className="mc-btn px-2! py-1!" onClick={handleJson}>
          JSON
        </button>
        <button type="button" className="mc-btn px-2! py-1!" onClick={handleSchem}>
          {dict.tool.exportSchem}
        </button>
        <button type="button" className="mc-btn px-2! py-1!" onClick={handleLitematic}>
          {dict.tool.exportLitematic}
        </button>
        <button type="button" className="mc-btn px-2! py-1!" onClick={handleCopyBlocks}>
          {dict.tool.copyBlocks}
        </button>
        <button type="button" className="mc-btn px-2! py-1!" onClick={handleCopyLink}>
          {dict.tool.copyLink}
        </button>
        {hasStaticPage && (
          <button type="button" className="mc-btn px-2! py-1!" onClick={handlePermLink}>
            {dict.tool.permLink}
          </button>
        )}
        <button type="button" className="mc-btn px-2! py-1!" onClick={handleSetblock}>
          {dict.tool.setblock}
        </button>
        {shape.layers.length > 0 && (
          <button type="button" className="mc-btn px-2! py-1!" onClick={handleSetblockAll}>
            {dict.tool.allLayers} ({shape.totalBlockCount})
          </button>
        )}
      </div>
      {toast && (
        <p role="status" className="font-pixel text-[10px] text-accent">{toast}</p>
      )}
    </div>
  );

  const mobileBar = (
    <div className="flex flex-wrap gap-1.5 lg:hidden">
      {(["controls", "preview", "export"] as MobileTab[]).map((mt) => (
        <button
          key={mt}
          type="button"
          onClick={() => setMobileTab(mt)}
          className={`mc-btn px-3! py-1! ${mobileTab === mt ? "mc-btn-selected" : ""}`}
        >
          {mt === "controls"
            ? dict.nav.tool
            : mt === "preview"
              ? dict.tool.blueprint
              : dict.tool.exportPng}
        </button>
      ))}
    </div>
  );

  const content = (
    <div className="grid gap-4 lg:grid-cols-[340px_1fr]">
      <div className="hidden flex-col gap-4 p-1 lg:flex lg:h-[calc(100vh-180px)] lg:overflow-y-auto">
        {controlsPanel}
      </div>

      <div className="flex min-w-0 flex-col gap-4">
        <div className="hidden flex-col gap-4 lg:flex">{previewPanel}</div>
        <div className="lg:hidden">
          {mobileBar}
          <div className="mt-4">
            {mobileTab === "controls" && controlsPanel}
            {mobileTab === "preview" && previewPanel}
            {mobileTab === "export" && exportPanel}
          </div>
        </div>
      </div>
    </div>
  );

  if (state.fullscreen) {
    const overlay = (
      <div className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-bg p-4">
        <div className="flex items-center justify-between pb-2">
          <span className="font-pixel text-[10px] text-muted">{dict.siteName}</span>
          <button
            type="button"
            className="mc-btn px-3! py-1!"
            onClick={() => setState((s) => ({ ...s, fullscreen: false }))}
          >
            {dict.tool.fullscreen} ✕
          </button>
        </div>
        <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[340px_minmax(0,1fr)]">
          <div className="min-h-0 overflow-y-auto p-1">{controlsPanel}</div>
          <div className="flex min-h-0 flex-col gap-4 overflow-x-hidden overflow-y-auto p-1">
            {previewPanel}
          </div>
        </div>
      </div>
    );
    return createPortal(overlay, document.body);
  }

  return content;
}
