import { describe, expect, it } from "vitest";
import { gunzipSync } from "node:zlib";
import { generateShape, type ShapeParams } from "@/lib/shapes";
import {
  buildLitematicNbt,
  buildSchemNbt,
  gzipBytes,
  minecraftBlockName,
  shapeVoxels,
} from "@/lib/schematic";

// Minimal NBT reader to verify our writers produce parseable NBT.
type NbtValue =
  | number
  | bigint
  | string
  | NbtValue[]
  | { [key: string]: NbtValue }
  | Uint8Array;

function parseNbt(buf: Uint8Array): { name: string; value: NbtValue } {
  const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  let pos = 0;
  const readName = () => {
    const len = view.getInt16(pos);
    pos += 2;
    const s = new TextDecoder().decode(buf.subarray(pos, pos + len));
    pos += len;
    return s;
  };
  const readPayload = (type: number): NbtValue => {
    switch (type) {
      case 1: return view.getInt8(pos++);
      case 2: { const v = view.getInt16(pos); pos += 2; return v; }
      case 3: { const v = view.getInt32(pos); pos += 4; return v; }
      case 4: { const v = view.getBigInt64(pos); pos += 8; return v; }
      case 7: {
        const len = view.getInt32(pos); pos += 4;
        const v = buf.subarray(pos, pos + len); pos += len; return v;
      }
      case 8: return readName();
      case 9: {
        const elem = view.getUint8(pos++);
        const len = view.getInt32(pos); pos += 4;
        return Array.from({ length: len }, () => readPayload(elem));
      }
      case 10: {
        const obj: { [key: string]: NbtValue } = {};
        for (;;) {
          const t = view.getUint8(pos++);
          if (t === 0) break;
          obj[readName()] = readPayload(t);
        }
        return obj;
      }
      case 11: {
        const len = view.getInt32(pos); pos += 4;
        return Array.from({ length: len }, () => {
          const v = view.getInt32(pos); pos += 4; return v;
        });
      }
      case 12: {
        const len = view.getInt32(pos); pos += 4;
        return Array.from({ length: len }, () => {
          const v = view.getBigInt64(pos); pos += 8; return v;
        });
      }
      default: throw new Error(`unknown tag ${type} at ${pos}`);
    }
  };
  const type = view.getUint8(pos++);
  const name = readName();
  const value = readPayload(type);
  expect(pos).toBe(buf.length);
  return { name, value };
}

const SHAPES: ShapeParams[] = [
  { type: "circle", d: 21 },
  { type: "circle", d: 20, style: "filled" },
  { type: "oval", w: 25, h: 13 },
  { type: "arc", d: 25, start: 0, span: 90 },
  { type: "sphere", d: 21 },
  { type: "dome", d: 25 },
  { type: "torus", d: 21, t: 7 },
  { type: "ellipsoid", w: 21, h: 21, dp: 11 },
];

describe("schematic export", () => {
  it("maps palette ids to minecraft names", () => {
    expect(minecraftBlockName("stone")).toBe("minecraft:stone");
    expect(minecraftBlockName("oak-planks")).toBe("minecraft:oak_planks");
    expect(minecraftBlockName("snow")).toBe("minecraft:snow_block");
  });

  for (const params of SHAPES) {
    it(`${params.type} .schem parses and block count matches engine`, () => {
      const shape = generateShape(params);
      const { name, value } = parseNbt(buildSchemNbt(shape, "stone-bricks", "test"));
      expect(name).toBe("Schematic");
      const root = value as Record<string, NbtValue>;
      expect(root.Version).toBe(2);
      const vol = shapeVoxels(shape);
      expect(root.Width).toBe(vol.sizeX);
      expect(root.Height).toBe(vol.sizeY);
      expect(root.Length).toBe(vol.sizeZ);
      const palette = root.Palette as Record<string, NbtValue>;
      expect(palette["minecraft:air"]).toBe(0);
      expect(palette["minecraft:stone_bricks"]).toBe(1);
      const data = root.BlockData as Uint8Array;
      expect(data.length).toBe(vol.sizeX * vol.sizeY * vol.sizeZ);
      const count = data.reduce((s, b) => s + (b === 1 ? 1 : 0), 0);
      expect(count).toBe(shape.totalBlockCount);
    });

    it(`${params.type} .litematic parses and block count matches engine`, () => {
      const shape = generateShape(params);
      const { value } = parseNbt(buildLitematicNbt(shape, "oak-planks", "test"));
      const root = value as Record<string, NbtValue>;
      expect(root.Version).toBe(6);
      const meta = root.Metadata as Record<string, NbtValue>;
      expect(meta.TotalBlocks).toBe(shape.totalBlockCount);
      const regions = root.Regions as Record<string, NbtValue>;
      const region = regions["test"] as Record<string, NbtValue>;
      const palette = region.BlockStatePalette as Record<string, NbtValue>[];
      expect(palette[0].Name).toBe("minecraft:air");
      expect(palette[1].Name).toBe("minecraft:oak_planks");
      const vol = shapeVoxels(shape);
      const total = vol.sizeX * vol.sizeY * vol.sizeZ;
      const longs = region.BlockStates as bigint[];
      expect(longs.length).toBe(Math.ceil((total * 2) / 64));
      let count = 0;
      for (let i = 0; i < total; i++) {
        const bitPos = i * 2;
        const entry = Number(
          (BigInt.asUintN(64, longs[Math.floor(bitPos / 64)]) >>
            BigInt(bitPos % 64)) & BigInt(3)
        );
        if (entry === 1) count++;
        else expect(entry).toBe(0);
      }
      expect(count).toBe(shape.totalBlockCount);
    });
  }

  it("known counts: circle 21 outline=56, sphere 21 hollow=1082", () => {
    const circle = generateShape({ type: "circle", d: 21 });
    expect(shapeVoxels(circle).voxels.length).toBe(56);
    const sphere = generateShape({ type: "sphere", d: 21 });
    expect(shapeVoxels(sphere).voxels.length).toBe(1082);
  });

  it("gzip round-trips through gunzip", async () => {
    const shape = generateShape({ type: "sphere", d: 21 });
    const nbt = buildSchemNbt(shape, "stone", "sphere-21");
    const blob = await gzipBytes(nbt);
    const gz = new Uint8Array(await blob.arrayBuffer());
    expect(gz[0]).toBe(0x1f);
    expect(gz[1]).toBe(0x8b);
    expect(new Uint8Array(gunzipSync(gz))).toEqual(nbt);
  });
});
