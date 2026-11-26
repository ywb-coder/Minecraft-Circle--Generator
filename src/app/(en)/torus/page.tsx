import type { Metadata } from "next";
import ShapeHub, { shapeHubMetadata } from "@/app/_seo/shape-hub";
import { defaultLocale } from "@/lib/i18n/locales";

export async function generateMetadata(): Promise<Metadata> {
  return shapeHubMetadata({ type: "torus", locale: defaultLocale });
}

export default async function Page() {
  return <ShapeHub type="torus" locale={defaultLocale} />;
}
