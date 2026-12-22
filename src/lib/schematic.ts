import type { ShapeResult } from "@/lib/shapes";

/**
 * Schematic exporters: Sponge Schematic v2 (.schem, WorldEdit/FAWE) and
 * Litematica (.litematic). Both are gzip-compressed NBT.
 *
 * Format references:
 * - Sponge Schematic Specification v2: root compound "Schematic" with
 *   Version=2, DataVersion, Width/Height/Length (short), Offset (int[3]),
 *   PaletteMax, Palette (block-state string -> int), BlockData (byte array
 *   of varint palette indices, order index=(y*Length+z)*Width+x),
 *   BlockEntities, Metadata (Name/Author/Date/WEOffsetX/Y/Z).
 * - Litematica: root compound with Version=6, MinecraftDataVersion,
 *   Metadata (Name/Author/Description/EnclosingSize/TotalBlocks/
 *   TotalVolume/RegionCount/TimeCreated/TimeModified) and Regions; each
 *   region has Position/Size compounds, BlockStatePalette (list of
 *   {Name} compounds, air at index 0) and BlockStates (long array,
 *   contiguous bit stream, bits=max(2,ceil(log2(paletteSize))),
 *   index=(y*sizeZ+z)*sizeX+x).
 *
 * DataVersion 3465 = Java 1.20.1; every block in the palette exists there
 * and in later releases.
 */
export const SCHEMATIC_DATA_VERSION = 3465;

export interface Voxel {
  x: number;
  y: number;
  z: number;
}

export interface VoxelVolume {
  voxels: Voxel[];
  minX: number;
  minY: number;
  minZ: number;
  sizeX: number;
  sizeY: number;
  sizeZ: number;
}

/** All blocks of a shape: every layer for layered shapes, one layer for flat. */
export function shapeVoxels(shape: ShapeResult): VoxelVolume {
  const voxels: Voxel[] = [];
  if (shape.layers.length > 0) {
    for (const layer of shape.layers) {
      for (const p of layer.points) voxels.push({ x: p.x, y: layer.z, z: p.y });
    }
  } else {
    for (const p of shape.points) voxels.push({ x: p.x, y: 0, z: p.y });
  }
  let minX = Infinity, minY = Infinity, minZ = Infinity;
  let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
  for (const v of voxels) {
    if (v.x < minX) minX = v.x;
    if (v.y < minY) minY = v.y;
    if (v.z < minZ) minZ = v.z;
    if (v.x > maxX) maxX = v.x;
    if (v.y > maxY) maxY = v.y;
    if (v.z > maxZ) maxZ = v.z;
  }
  if (voxels.length === 0) {
    return { voxels, minX: 0, minY: 0, minZ: 0, sizeX: 1, sizeY: 1, sizeZ: 1 };
  }
  return {
    voxels,
    minX,
    minY,
    minZ,
    sizeX: maxX - minX + 1,
    sizeY: maxY - minY + 1,
    sizeZ: maxZ - minZ + 1,
  };
}

/** Palette block id (kebab-case) -> Minecraft block-state name. */
export function minecraftBlockName(blockId: string): string {
  const id = blockId === "snow" ? "snow_block" : blockId.replace(/-/g, "_");
  return `minecraft:${id}`;
}

// --- Minimal NBT writer (big-endian, Java edition) ---

const TAG = {
  end: 0,
  byte: 1,
  short: 2,
  int: 3,
  long: 4,
  byteArray: 7,
  string: 8,
  list: 9,
  compound: 10,
  intArray: 11,
  longArray: 12,
} as const;

class NbtWriter {
  private chunks: Uint8Array[] = [];
  private length = 0;

  private push(bytes: Uint8Array) {
    this.chunks.push(bytes);
    this.length += bytes.length;
  }

  private u8(v: number) {
    this.push(new Uint8Array([v & 0xff]));
  }

  private i16(v: number) {
    const b = new Uint8Array(2);
    new DataView(b.buffer).setInt16(0, v);
    this.push(b);
  }

  private i32(v: number) {
    const b = new Uint8Array(4);
    new DataView(b.buffer).setInt32(0, v);
    this.push(b);
  }

  private i64(v: bigint) {
    const b = new Uint8Array(8);
    new DataView(b.buffer).setBigInt64(0, v);
    this.push(b);
  }

  private name(name: string) {
    const encoded = new TextEncoder().encode(name);
    this.i16(encoded.length);
    this.push(encoded);
  }

  private header(type: number, name: string) {
    this.u8(type);
    this.name(name);
  }

  rootCompound(name: string) {
    this.header(TAG.compound, name);
  }

  endCompound() {
    this.u8(TAG.end);
  }

  compound(name: string) {
    this.header(TAG.compound, name);
  }

  int(name: string, v: number) {
    this.header(TAG.int, name);
    this.i32(v);
  }

  short(name: string, v: number) {
    this.header(TAG.short, name);
    this.i16(v);
  }

  long(name: string, v: bigint) {
    this.header(TAG.long, name);
    this.i64(v);
  }

  string(name: string, v: string) {
    this.header(TAG.string, name);
    this.name(v);
  }

  intArray(name: string, values: number[]) {
    this.header(TAG.intArray, name);
    this.i32(values.length);
    for (const v of values) this.i32(v);
  }

  longArray(name: string, values: bigint[]) {
    this.header(TAG.longArray, name);
    this.i32(values.length);
    for (const v of values) this.i64(v);
  }

  byteArray(name: string, values: Uint8Array) {
    this.header(TAG.byteArray, name);
    this.i32(values.length);
    this.push(values);
  }

  /** List header; caller writes each element payload (no type/name). */
  list(name: string, elementType: number, count: number) {
    this.header(TAG.list, name);
    this.u8(elementType);
    this.i32(count);
  }

  /** Unnamed string payload (list element). */
  stringPayload(v: string) {
    this.name(v);
  }

  bytes(): Uint8Array {
    const out = new Uint8Array(this.length);
    let offset = 0;
    for (const chunk of this.chunks) {
      out.set(chunk, offset);
      offset += chunk.length;
    }
    return out;
  }
}

function occupiedSet(vol: VoxelVolume): Set<number> {
  const set = new Set<number>();
  for (const v of vol.voxels) {
    const x = v.x - vol.minX;
    const y = v.y - vol.minY;
    const z = v.z - vol.minZ;
    set.add((y * vol.sizeZ + z) * vol.sizeX + x);
  }
  return set;
}

/** Sponge Schematic v2 NBT (uncompressed). Palette: 0=air, 1=block. */
export function buildSchemNbt(
  shape: ShapeResult,
  blockId: string,
  name: string
): Uint8Array {
  const vol = shapeVoxels(shape);
  const occupied = occupiedSet(vol);
  const total = vol.sizeX * vol.sizeY * vol.sizeZ;
  const blockData = new Uint8Array(total);
  for (let i = 0; i < total; i++) blockData[i] = occupied.has(i) ? 1 : 0;

  const w = new NbtWriter();
  w.rootCompound("Schematic");
  w.int("Version", 2);
  w.int("DataVersion", SCHEMATIC_DATA_VERSION);
  w.compound("Metadata");
  w.string("Name", name);
  w.string("Author", "PixelCircle");
  w.long("Date", BigInt(Date.now()));
  // Paste origin is the shape center: min corner sits at (minX, minY, minZ).
  w.int("WEOffsetX", vol.minX);
  w.int("WEOffsetY", vol.minY);
  w.int("WEOffsetZ", vol.minZ);
  w.endCompound();
  w.short("Width", vol.sizeX);
  w.short("Height", vol.sizeY);
  w.short("Length", vol.sizeZ);
  w.intArray("Offset", [vol.minX, vol.minY, vol.minZ]);
  w.int("PaletteMax", 2);
  w.compound("Palette");
  w.int("minecraft:air", 0);
  w.int(minecraftBlockName(blockId), 1);
  w.endCompound();
  w.byteArray("BlockData", blockData);
  w.list("BlockEntities", TAG.compound, 0);
  w.endCompound();
  return w.bytes();
}

/** Litematica NBT (uncompressed), one region, palette 0=air, 1=block. */
export function buildLitematicNbt(
  shape: ShapeResult,
  blockId: string,
  name: string
): Uint8Array {
  const vol = shapeVoxels(shape);
  const occupied = occupiedSet(vol);
  const total = vol.sizeX * vol.sizeY * vol.sizeZ;
  // Palette of 2 entries -> 2 bits per entry, contiguous bit stream.
  const bits = 2;
  const longs = new Array<bigint>(Math.ceil((total * bits) / 64)).fill(BigInt(0));
  for (let i = 0; i < total; i++) {
    if (!occupied.has(i)) continue;
    const bitPos = i * bits;
    const longIdx = Math.floor(bitPos / 64);
    const shift = BigInt(bitPos % 64);
    longs[longIdx] |= BigInt(1) << shift;
    if (bitPos % 64 > 62) {
      // Entry straddles into the next long (cannot happen at 2 bits, kept
      // for correctness if palette size grows).
      longs[longIdx + 1] |= BigInt(1) >> BigInt(64 - (bitPos % 64));
    }
  }
  const now = BigInt(Date.now());

  const w = new NbtWriter();
  w.rootCompound("");
  w.int("Version", 6);
  w.int("MinecraftDataVersion", SCHEMATIC_DATA_VERSION);
  w.compound("Metadata");
  w.string("Name", name);
  w.string("Author", "PixelCircle");
  w.string("Description", "Generated at pixelcircle.online");
  w.compound("EnclosingSize");
  w.int("x", vol.sizeX);
  w.int("y", vol.sizeY);
  w.int("z", vol.sizeZ);
  w.endCompound();
  w.int("TotalBlocks", vol.voxels.length);
  w.int("TotalVolume", total);
  w.int("RegionCount", 1);
  w.long("TimeCreated", now);
  w.long("TimeModified", now);
  w.endCompound();
  w.compound("Regions");
  w.compound(name);
  w.compound("Position");
  w.int("x", vol.minX);
  w.int("y", vol.minY);
  w.int("z", vol.minZ);
  w.endCompound();
  w.compound("Size");
  w.int("x", vol.sizeX);
  w.int("y", vol.sizeY);
  w.int("z", vol.sizeZ);
  w.endCompound();
  w.list("BlockStatePalette", TAG.compound, 2);
  w.string("Name", "minecraft:air");
  w.endCompound();
  w.string("Name", minecraftBlockName(blockId));
  w.endCompound();
  w.longArray("BlockStates", longs);
  w.list("TileEntities", TAG.compound, 0);
  w.list("Entities", TAG.compound, 0);
  w.list("PendingBlockTicks", TAG.compound, 0);
  w.list("PendingFluidTicks", TAG.compound, 0);
  w.endCompound(); // region
  w.endCompound(); // Regions
  w.endCompound(); // root
  return w.bytes();
}

export async function gzipBytes(data: Uint8Array): Promise<Blob> {
  const stream = new Blob([data as BlobPart])
    .stream()
    .pipeThrough(new CompressionStream("gzip"));
  return new Response(stream).blob();
}
