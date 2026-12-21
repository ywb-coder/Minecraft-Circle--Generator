/**
 * generate-shape-images.mjs — render blueprint preview images at build time.
 *
 * Writes public/shape-pngs/<shape>.png for every shape size the SEO pages
 * reference. Pure Node (zlib PNG encoder, no dependencies) so it runs in any
 * build environment, unlike the Playwright screenshot script
 * (render-shape-pngs.mjs), which needs a browser download.
 *
 * Geometry mirrors src/lib/shapes (canonical chart convention: a cell is in
 * the filled disc when its center lies inside a circle of the stated
 * diameter; outline = one-block edge of that disc). Keep the two in sync;
 * canonical counts: d=21 outline 56, d=33 outline 92, d=101 outline 284.
 * Sphere/ellipsoid previews show the equator layer (the widest ring);
 * dome shows its base ring; torus shows its top ring.
 *
 * Runs as part of `npm run build`. Generated PNGs are gitignored.
 */

import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const ROOT = path.resolve(import.meta.dirname, "..");
const PNG_DIR = path.join(ROOT, "public", "shape-pngs");

// ---------- geometry (mirror of src/lib/shapes) ----------

const shapeCenter = (d) => (d % 2 === 0 ? -0.5 : 0);

function rowRange(c, r, y) {
  const dy = y - c;
  const rest = r * r - dy * dy;
  if (rest < 0) return null;
  const dx = Math.sqrt(rest);
  return [Math.ceil(c - dx), Math.floor(c + dx)];
}

function edgeFromRows(rows) {
  const cells = [];
  for (let i = 0; i < rows.length; i++) {
    const { y, range } = rows[i];
    const [a, b] = range;
    const prev = rows[i - 1]?.range;
    const next = rows[i + 1]?.range;
    const coverLo = Math.max(prev?.[0] ?? Infinity, next?.[0] ?? Infinity);
    const coverHi = Math.min(prev?.[1] ?? -Infinity, next?.[1] ?? -Infinity);
    for (let x = a; x <= b; x++) {
      if (x === a || x === b || x < coverLo || x > coverHi) cells.push({ x, y });
    }
  }
  return cells;
}

function outlineCircle(d) {
  if (d <= 1) return [{ x: 0, y: 0 }];
  const c = shapeCenter(d);
  const rows = [];
  for (let y = -Math.floor(d / 2); y <= Math.ceil(d / 2) - 1; y++) {
    const range = rowRange(c, d / 2, y);
    if (range) rows.push({ y, range });
  }
  return edgeFromRows(rows);
}

function outlineOval(w, h) {
  const cx = shapeCenter(w);
  const cy = shapeCenter(h);
  const rx = w / 2;
  const ry = h / 2;
  const rows = [];
  for (let y = -Math.floor(h / 2); y <= Math.ceil(h / 2) - 1; y++) {
    const ny = (y - cy) / ry;
    const rest = 1 - ny * ny;
    if (rest < 0) continue;
    const dx = rx * Math.sqrt(rest);
    rows.push({ y, range: [Math.ceil(cx - dx), Math.floor(cx + dx)] });
  }
  return edgeFromRows(rows);
}

/** Top layer of the torus shell (mirror of torusLayers in src/lib/shapes). */
function torusTopRing(outerD, tube) {
  const c = shapeCenter(outerD);
  const cz = shapeCenter(tube);
  const R = (outerD - tube) / 2;
  const rt = tube / 2;
  const axis = (n) => {
    const out = [];
    for (let i = -Math.floor(n / 2); i <= Math.ceil(n / 2) - 1; i++) out.push(i);
    return out;
  };
  const solid = new Set();
  for (const z of axis(tube))
    for (const y of axis(outerD))
      for (const x of axis(outerD)) {
        const dist = Math.hypot(x - c, y - c);
        if ((dist - R) ** 2 + (z - cz) ** 2 <= rt * rt) solid.add(`${x},${y},${z}`);
      }
  const zTop = axis(tube)[0];
  const points = [];
  for (const key of solid) {
    const [x, y, z] = key.split(",").map(Number);
    if (z !== zTop) continue;
    const exposed =
      !solid.has(`${x + 1},${y},${z}`) || !solid.has(`${x - 1},${y},${z}`) ||
      !solid.has(`${x},${y + 1},${z}`) || !solid.has(`${x},${y - 1},${z}`) ||
      !solid.has(`${x},${y},${z + 1}`) || !solid.has(`${x},${y},${z - 1}`);
    if (exposed) points.push({ x, y });
  }
  return points;
}

// ---------- PNG encoder (RGB, filter 0) ----------

const CRC_TABLE = (() => {
  const table = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

function encodePng(width, height, rgb) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // color type RGB
  const raw = Buffer.alloc(height * (1 + width * 3));
  for (let y = 0; y < height; y++) {
    raw[y * (1 + width * 3)] = 0;
    rgb.copy(raw, y * (1 + width * 3) + 1, y * width * 3, (y + 1) * width * 3);
  }
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

// ---------- render (same look as the blueprint panel) ----------

const BG = [19, 31, 54];
const AMBER = [251, 191, 36];
const GRID = [42, 54, 77];
const BORDER = [5, 13, 31];

function renderPng(points) {
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const p of points) {
    minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x);
    minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y);
  }
  const w = maxX - minX + 1;
  const h = maxY - minY + 1;
  const cell = Math.max(1, Math.min(24, Math.floor(448 / w)));
  const pad = 10;
  const W = w * cell + pad * 2;
  const H = h * cell + pad * 2;
  const rgb = Buffer.alloc(W * H * 3);
  const set = (x, y, [r, g, b]) => {
    const i = (y * W + x) * 3;
    rgb[i] = r;
    rgb[i + 1] = g;
    rgb[i + 2] = b;
  };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) set(x, y, BG);
  for (let i = 0; i <= w; i++) {
    const x = pad + i * cell;
    for (let y = pad; y <= pad + h * cell; y++) set(x, y, GRID);
  }
  for (let j = 0; j <= h; j++) {
    const y = pad + j * cell;
    for (let x = pad; x <= pad + w * cell; x++) set(x, y, GRID);
  }
  for (const p of points) {
    const x0 = pad + (p.x - minX) * cell;
    const y0 = pad + (maxY - p.y) * cell;
    for (let y = y0; y < y0 + cell; y++) {
      for (let x = x0; x < x0 + cell; x++) set(x, y, AMBER);
    }
  }
  for (let x = 0; x < W; x++) {
    set(x, 0, BORDER);
    set(x, 1, BORDER);
    set(x, H - 1, BORDER);
    set(x, H - 2, BORDER);
  }
  for (let y = 0; y < H; y++) {
    set(0, y, BORDER);
    set(1, y, BORDER);
    set(W - 1, y, BORDER);
    set(W - 2, y, BORDER);
  }
  return encodePng(W, H, rgb);
}

// ---------- image manifest (sizes referenced by SEO pages) ----------

const odd = (from, to) => {
  const out = [];
  for (let d = from; d <= to; d += 2) out.push(d);
  return out;
};

const IMAGES = [
  ...odd(5, 255).map((d) => [`circle-${d}`, outlineCircle(d)]),
  ...odd(5, 127).map((d) => [`sphere-${d}`, outlineCircle(d)]),
  ...odd(5, 127).map((d) => [`dome-${d}`, outlineCircle(d)]),
  ...[
    [15, 7], [21, 9], [25, 13], [31, 15], [35, 17], [41, 21],
    [51, 25], [61, 31], [71, 35], [81, 41], [101, 51], [121, 61],
  ].map(([w, h]) => [`oval-${w}-${h}`, outlineOval(w, h)]),
  ...[
    [21, 4], [25, 4], [33, 6], [41, 8], [49, 8], [57, 10],
    [65, 12], [73, 12], [81, 16], [97, 20], [113, 20], [129, 24],
  ].map(([d, t]) => [`torus-${d}-${t}`, torusTopRing(d, t)]),
  ...[
    [15, 11, 7], [21, 15, 9], [25, 17, 11], [33, 21, 13], [41, 25, 17],
    [49, 31, 21], [57, 37, 25], [65, 41, 29], [81, 51, 33],
    [97, 61, 41], [113, 71, 49], [129, 81, 57],
  ].map(([w, h, dp]) => [`ellipsoid-${w}-${h}-${dp}`, outlineOval(w, h)]),
];

fs.mkdirSync(PNG_DIR, { recursive: true });
for (const [name, points] of IMAGES) {
  fs.writeFileSync(path.join(PNG_DIR, `${name}.png`), renderPng(points));
}
console.log(`shape images: ${IMAGES.length} PNGs written to public/shape-pngs/`);
