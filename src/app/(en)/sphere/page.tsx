import type { Metadata } from "next";
import ShapeHub, { shapeHubMetadata } from "@/app/_seo/shape-hub";
import { defaultLocale } from "@/lib/i18n/locales";

export async function generateMetadata(): Promise<Metadata> {
  return shapeHubMetadata({ type: "sphere", locale: defaultLocale });
}

export default async function Page() {
  return <ShapeHub type="sphere" locale={defaultLocale} />;
}
