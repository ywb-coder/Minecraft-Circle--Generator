import Link from "@/components/StaticLink";
import type { ReactNode } from "react";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { defaultLocale, type Locale } from "@/lib/i18n/locales";
import SiteFooter from "@/components/SiteFooter";
import ConsentGate from "@/components/ConsentGate";
import { blogIndexPath } from "@/lib/blog-content";

export default function SeoShell({
  dict,
  locale,
  children,
}: {
  dict: Dictionary;
  locale: Locale;
  children: ReactNode;
}) {
  const home = locale === defaultLocale ? "/" : `/${locale}/`;
  return (
    <div className="flex min-h-full flex-col">
      <header className="border-b-4 border-mc-border bg-panel-2">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
          <Link href={home} className="flex items-center gap-2">
            <span className="pixel-shadow grid h-8 w-8 place-items-center bg-accent font-pixel text-[8px] text-[#1a1205]">
              CG
            </span>
            <span className="font-pixel text-[10px] tracking-wide text-ink">
              {dict.siteName}
            </span>
          </Link>
          <nav className="flex items-center gap-3 sm:gap-4">
            <Link href={home} className="font-pixel text-[10px] text-ink hover:text-accent">
              {dict.nav.tool}
            </Link>
            <Link href={blogIndexPath(locale)} className="font-pixel text-[10px] text-ink hover:text-accent">
              {dict.nav.guides}
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <div className="mx-auto max-w-5xl px-4 py-10">{children}</div>
      </main>
      <SiteFooter dict={dict} locale={locale} />
      <ConsentGate />
    </div>
  );
}
