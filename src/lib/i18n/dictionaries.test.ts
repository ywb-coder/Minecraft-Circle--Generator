import { describe, expect, it } from "vitest";
import { locales } from "./locales";
import en from "./dictionaries/en.json";
import de from "./dictionaries/de.json";
import es from "./dictionaries/es.json";
import fr from "./dictionaries/fr.json";
import pt from "./dictionaries/pt.json";
import tr from "./dictionaries/tr.json";
import itDict from "./dictionaries/it.json";
import ru from "./dictionaries/ru.json";
import pl from "./dictionaries/pl.json";
import id from "./dictionaries/id.json";
import zh from "./dictionaries/zh.json";

const ALL: Record<string, unknown> = {
  en, de, es, fr, pt, tr, it: itDict, ru, pl, id, zh,
};

function flatten(value: unknown, prefix = ""): Record<string, string> {
  if (Array.isArray(value)) {
    return Object.assign(
      {},
      ...value.map((v, i) => flatten(v, `${prefix}[${i}]`)),
    );
  }
  if (value && typeof value === "object") {
    return Object.assign(
      {},
      ...Object.entries(value).map(([k, v]) =>
        flatten(v, prefix ? `${prefix}.${k}` : k),
      ),
    );
  }
  return { [prefix]: String(value) };
}

const placeholders = (s: string) =>
  [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

describe("dictionaries", () => {
  const enFlat = flatten(en);

  it("covers every locale", () => {
    expect(Object.keys(ALL).sort()).toEqual([...locales].sort());
  });

  for (const locale of locales) {
    it(`${locale} has identical keys, placeholders and no empty strings`, () => {
      const flat = flatten(ALL[locale]);
      expect(Object.keys(flat).sort()).toEqual(Object.keys(enFlat).sort());
      for (const [key, value] of Object.entries(flat)) {
        expect(value.trim(), `${locale}:${key}`).not.toBe("");
        expect(placeholders(value), `${locale}:${key}`).toEqual(
          placeholders(enFlat[key]),
        );
      }
    });
  }
});
