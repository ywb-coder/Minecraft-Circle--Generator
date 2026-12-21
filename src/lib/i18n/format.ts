export function interpolate(
  template: string,
  vars: Record<string, string | number>
): string {
  return template.replace(/\{(\w+)\}/g, (match, key) => {
    const value = vars[key];
    return value === undefined ? match : String(value);
  });
}

type PluralForms = Partial<Record<Intl.LDMLPluralRule, string>> & {
  other: string;
};

/**
 * Nouns that follow a count in per-size templates ("{stacksLabel} of 64",
 * "about {timeLabel}"). Templates carry only the label placeholder so the
 * noun agrees with the number in every locale (1 stack / 2 stacks,
 * 1 минута / 2 минуты / 5 минут, ...).
 */
const STACK_NOUNS: Record<string, PluralForms> = {
  en: { one: "stack", other: "stacks" },
  de: { other: "Stapel" },
  es: { one: "pila", other: "pilas" },
  fr: { one: "pile", other: "piles" },
  pt: { one: "pilha", other: "pilhas" },
  tr: { other: "adet 64'lük istif" },
  it: { one: "pila", other: "pile" },
  ru: { one: "стак", few: "стака", many: "стаков", other: "стаков" },
  pl: { one: "stos", few: "stosy", many: "stosów", other: "stosów" },
  id: { other: "tumpukan" },
  zh: { other: "组" },
};

const MINUTE_NOUNS: Record<string, PluralForms> = {
  en: { one: "minute", other: "minutes" },
  de: { one: "Minute", other: "Minuten" },
  es: { one: "minuto", other: "minutos" },
  fr: { one: "minute", other: "minutes" },
  pt: { one: "minuto", other: "minutos" },
  tr: { other: "dakika" },
  it: { one: "minuto", other: "minuti" },
  ru: { one: "минута", few: "минуты", many: "минут", other: "минут" },
  pl: { one: "minuta", few: "minuty", many: "minut", other: "minut" },
  id: { other: "menit" },
  zh: { other: "分钟" },
};

function countLabel(
  nouns: Record<string, PluralForms>,
  locale: string,
  count: number
): string {
  const forms = nouns[locale] ?? nouns.en;
  let category: Intl.LDMLPluralRule = "other";
  try {
    category = new Intl.PluralRules(locale).select(count);
  } catch {
    category = count === 1 ? "one" : "other";
  }
  return `${count} ${forms[category] ?? forms.other}`;
}

/** "1 stack" / "2 stacks" (localized) for {stacksLabel} placeholders. */
export function stacksLabel(locale: string, stacks: number): string {
  return countLabel(STACK_NOUNS, locale, stacks);
}

/** "1 minute" / "2 minutes" (localized) for {timeLabel} placeholders. */
export function minutesLabel(locale: string, minutes: number): string {
  return countLabel(MINUTE_NOUNS, locale, minutes);
}
