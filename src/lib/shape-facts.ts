import {
  generateShape,
  type ShapeParams,
  type ShapeResult,
  type ShapeType,
} from "./shapes";

export type PageShapeType = Exclude<ShapeType, "arc">;

export type ShapeFactInput =
  | { type: "circle" | "sphere" | "dome"; d: number }
  | { type: "oval"; w: number; h: number }
  | { type: "torus"; d: number; t: number }
  | { type: "ellipsoid"; w: number; h: number; dp: number }
  | { type: "arc"; d: number; start?: number; span?: number };

export interface ShapeDimensions {
  /** Width and height describe the ground footprint. */
  width: number;
  height: number;
  /** Depth is the number of generated Z layers, not the layout parameter. */
  depth: number;
  diameter?: number;
  tube?: number;
  text: string;
}

export interface ShapeDefinition {
  name: string;
  geometry: string;
  countSemantics: "single-layer outline" | "total across all layers";
}

export interface ShapeFacts {
  type: ShapeType;
  definition: ShapeDefinition;
  shape: ShapeResult;
  dimensions: ShapeDimensions;
  primaryDimension: number;
  blockCount: number;
  firstLayerBlockCount: number;
  outlineBlockCount: number | null;
  totalBlockCount: number;
  layerCount: number;
  stackCount: number;
  path: string;
  isLayered: boolean;
}

export const SHAPE_DEFINITIONS: Record<ShapeType, ShapeDefinition> = {
  circle: {
    name: "Circle",
    geometry:
      "A one-block-thick pixel ring on a square Minecraft block grid, defined by its diameter. A block belongs to the filled disc when its center lies inside a circle of that diameter, and the outline is the one-block edge of that disc — the standard Minecraft circle-chart convention (diameter 21: 56 outline / 349 filled; diameter 101: 284 / 8,021). The generator prints an exact pixel grid to copy block by block.",
    countSemantics: "single-layer outline",
  },
  oval: {
    name: "Oval",
    geometry:
      "A stretched circle with independent width and height on a square Minecraft block grid, generated as a single-layer outline.",
    countSemantics: "single-layer outline",
  },
  sphere: {
    name: "Sphere",
    geometry:
      "A closed one-block voxel shell: a block is in the solid when its center lies inside the sphere, and the shell keeps every solid block with open air on at least one of its six sides (diameter 21: 1,082 blocks hollow, 4,945 solid).",
    countSemantics: "total across all layers",
  },
  dome: {
    name: "Dome",
    geometry:
      "The upper half of the sphere shell with a flat base, built from the widest base ring upward to a filled cap disc (diameter 21: 569 blocks).",
    countSemantics: "total across all layers",
  },
  arc: {
    name: "Arc",
    geometry:
      "A selected angular section of a circle outline on the same pixel grid.",
    countSemantics: "single-layer outline",
  },
  torus: {
    name: "Torus",
    geometry:
      "A closed one-block voxel shell defined by an outer diameter and a tube diameter; height equals the tube diameter (21x7: 724 blocks hollow, 1,696 solid).",
    countSemantics: "total across all layers",
  },
  ellipsoid: {
    name: "Ellipsoid",
    geometry:
      "A sphere stretched on three axes, built as a closed one-block voxel shell in stacked layers; layer count equals the depth.",
    countSemantics: "total across all layers",
  },
};

function dimensionsFor(
  input: ShapeFactInput,
  shape: ShapeResult
): ShapeDimensions {
  if (input.type === "oval") {
    return {
      width: shape.width,
      height: shape.height,
      depth: shape.depth,
      text: `${input.w}x${input.h}`,
    };
  }
  if (input.type === "ellipsoid") {
    return {
      width: shape.width,
      height: shape.height,
      depth: shape.depth,
      text: `${input.w}x${input.h}x${input.dp}`,
    };
  }
  if (input.type === "torus") {
    return {
      width: shape.width,
      height: shape.height,
      depth: shape.depth,
      diameter: input.d,
      tube: input.t,
      text: `${input.d}x${input.t}`,
    };
  }
  if (input.type === "sphere" || input.type === "dome") {
    return {
      width: shape.width,
      height: shape.height,
      depth: shape.depth,
      diameter: input.d,
      text: `${input.d}x${input.d}`,
    };
  }
  return {
    width: shape.width,
    height: shape.height,
    depth: shape.depth,
    diameter: input.d,
    text: `${input.d}x${input.d}`,
  };
}

function paramsFor(input: ShapeFactInput): ShapeParams {
  if (input.type === "oval") {
    return { type: "oval", w: input.w, h: input.h, style: "outline" };
  }
  if (input.type === "torus") {
    return { type: "torus", d: input.d, t: input.t };
  }
  if (input.type === "ellipsoid") {
    return {
      type: "ellipsoid",
      w: input.w,
      h: input.h,
      dp: input.dp,
      style: "outline",
    };
  }
  if (input.type === "arc") {
    return {
      type: "arc",
      d: input.d,
      start: input.start,
      span: input.span,
      style: "outline",
    };
  }
  return { type: input.type, d: input.d, style: "outline" };
}

function pathFor(input: ShapeFactInput): string {
  if (input.type === "oval") return `/oval/${input.w}/${input.h}`;
  if (input.type === "torus") return `/torus/${input.d}/${input.t}`;
  if (input.type === "ellipsoid") {
    return `/ellipsoid/${input.w}/${input.h}/${input.dp}`;
  }
  return `/${input.type}/${input.d}`;
}

/**
 * Single source for user-facing shape dimensions and generated counts.
 *
 * `generateShape()` remains the geometry authority. This wrapper only names
 * the result consistently and makes the layered count semantics explicit.
 */
export function getShapeFacts(input: ShapeFactInput): ShapeFacts {
  const shape = generateShape(paramsFor(input));
  const dimensions = dimensionsFor(input, shape);
  const layerCount = shape.layers.length;
  const isLayered = layerCount > 0;
  const blockCount = isLayered ? shape.totalBlockCount : shape.blockCount;
  const firstLayerBlockCount = isLayered
    ? shape.layers[0]?.blockCount ?? 0
    : shape.blockCount;
  const primaryDimension =
    input.type === "oval" || input.type === "ellipsoid" ? input.w : input.d;

  return {
    type: input.type,
    definition: SHAPE_DEFINITIONS[input.type],
    shape,
    dimensions,
    primaryDimension,
    blockCount,
    firstLayerBlockCount,
    outlineBlockCount: isLayered ? null : shape.blockCount,
    totalBlockCount: blockCount,
    layerCount,
    stackCount: Math.ceil(blockCount / 64),
    path: pathFor(input),
    isLayered,
  };
}

export function formatShapeDimensions(input: ShapeFactInput): string {
  return getShapeFacts(input).dimensions.text;
}

