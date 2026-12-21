import { describe, expect, it } from "vitest";
import { interpolate, minutesLabel, stacksLabel } from "./i18n/format";
import { locales } from "./i18n/locales";
import { DEFAULT_STATE, normalizeToolState } from "@/components/tool/tool-state";
import de from "./i18n/dictionaries/de.json";
import en from "./i18n/dictionaries/en.json";
import es from "./i18n/dictionaries/es.json";
import fr from "./i18n/dictionaries/fr.json";
import id from "./i18n/dictionaries/id.json";
import itDict from "./i18n/dictionaries/it.json";
import pl from "./i18n/dictionaries/pl.json";
import pt from "./i18n/dictionaries/pt.json";
import ru from "./i18n/dictionaries/ru.json";
import tr from "./i18n/dictionaries/tr.json";
import zh from "./i18n/dictionaries/zh.json";

const DICTS: Record<string, typeof en> = {
  en, de, es, fr, pt, tr, it: itDict, ru, pl, id, zh,
};

describe("plural labels (report 39 B)", () => {
  it("english singular/plural", () => {
    expect(stacksLabel("en", 1)).toBe("1 stack");
    expect(stacksLabel("en", 2)).toBe("2 stacks");
    expect(minutesLabel("en", 1)).toBe("1 minute");
    expect(minutesLabel("en", 5)).toBe("5 minutes");
  });

  it("slavic few/many forms", () => {
    expect(stacksLabel("ru", 1)).toBe("1 стак");
    expect(stacksLabel("ru", 2)).toBe("2 стака");
    expect(stacksLabel("ru", 5)).toBe("5 стаков");
    expect(minutesLabel("ru", 21)).toBe("21 минута");
    expect(stacksLabel("pl", 1)).toBe("1 stos");
    expect(stacksLabel("pl", 3)).toBe("3 stosy");
    expect(stacksLabel("pl", 5)).toBe("5 stosów");
    expect(minutesLabel("pl", 1)).toBe("1 minuta");
  });

  it("every locale renders singular templates without leftover placeholders", () => {
    for (const locale of locales) {
      const dict = DICTS[locale];
      const vars = {
        shape: "Circle",
        d: "21x21",
        dimensions: "21x21",
        blocks: 56,
        stacks: 1,
        stacksLabel: stacksLabel(locale, 1),
        time: 1,
        timeLabel: minutesLabel(locale, 1),
        use: "x",
      };
      const texts = [
        interpolate(dict.perSize.faqA1, vars),
        interpolate(dict.perSize.materials.summary, vars),
        interpolate(dict.perSize.materials.stacks, vars),
        interpolate(dict.perSize.materials.time, vars),
        interpolate(dict.perSize.howToIntro, vars),
      ];
      for (const text of texts) {
        expect(text, locale).not.toMatch(/\{\w+\}/);
        expect(text, locale).not.toMatch(/\(s\)|\(n\)|pila\/e|stos\(y\)|стак\(а\)/);
      }
      // No dictionary template may still embed a bare plural noun after
      // {stacks}/{time}; labels carry the agreement now.
      const raw = JSON.stringify(dict);
      expect(raw, locale).not.toContain("{stacks} ");
      expect(raw, locale).not.toContain("{time} ");
    }
  });

  it("english d21 copy reads 1 stack / 1 minute", () => {
    const vars = {
      shape: "Circle",
      d: "21x21",
      dimensions: "21x21",
      blocks: 56,
      stacks: 1,
      stacksLabel: stacksLabel("en", 1),
      time: 1,
      timeLabel: minutesLabel("en", 1),
      use: "x",
    };
    expect(interpolate(en.perSize.materials.summary, vars)).toContain(
      "1 stack of 64 and about 1 minute"
    );
    expect(interpolate(en.perSize.faqA1, vars)).not.toContain("1 stacks");
    expect(interpolate(en.perSize.faqA1, vars)).not.toContain("1 minutes");
  });
});

describe("deep-link normalization (report 39 C)", () => {
  it("inner cutout wins over thickness like the UI controls", () => {
    const s = normalizeToolState({ ...DEFAULT_STATE, thickness: 3, inner: 6 });
    expect(s.inner).toBe(6);
    expect(s.thickness).toBe(1);
  });

  it("leaves valid states untouched", () => {
    const a = { ...DEFAULT_STATE, thickness: 3, inner: 0 };
    expect(normalizeToolState(a)).toBe(a);
    const b = { ...DEFAULT_STATE, thickness: 1, inner: 6 };
    expect(normalizeToolState(b)).toBe(b);
  });
});
