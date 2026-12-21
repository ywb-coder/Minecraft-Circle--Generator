"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { HREFLANG_MAP } from "@/lib/config";
import { locales, localeNames, type Locale } from "@/lib/i18n/locales";
import { localeHref } from "@/lib/i18n/locale-links";

/**
 * Footer language switcher rendered as plain anchors so every localized page
 * has an internal crawl path from every other language (previously only a
 * `<select>` on the homepage, which crawlers cannot follow).
 */
function LanguageLinksInner({
  locale,
  label,
  className,
}: {
  locale: Locale;
  label: string;
  className?: string;
}) {
  const pathname = usePathname() || "/";
  const search = useSearchParams().toString();
  return (
    <nav aria-label={label} className={className}>
      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1">
        {locales.map((code) => (
          <li key={code}>
            <a
              href={`${localeHref(pathname, code)}${search ? `?${search}` : ""}`}
              hrefLang={HREFLANG_MAP[code]}
              lang={code === "zh" ? "zh-CN" : code}
              aria-current={code === locale ? "page" : undefined}
              className={
                code === locale
                  ? "font-pixel text-[10px] text-accent"
                  : "pixel-link text-sm"
              }
            >
              {localeNames[code]}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function LanguageLinks(props: {
  locale: Locale;
  label: string;
  className?: string;
}) {
  return (
    <Suspense fallback={null}>
      <LanguageLinksInner {...props} />
    </Suspense>
  );
}
