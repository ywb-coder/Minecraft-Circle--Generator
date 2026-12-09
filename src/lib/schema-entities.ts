import { GITHUB_URL, LAUNCH_DATE, SITE_EMAIL, SITE_URL } from "./config";

export const SCHEMA_IDS = {
  organization: `${SITE_URL}/#organization`,
  website: `${SITE_URL}/#website`,
  application: `${SITE_URL}/#software-application`,
} as const;

export function pageSchemaId(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}#webpage`;
}

export function breadcrumbSchemaId(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}#breadcrumb`;
}

export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": SCHEMA_IDS.organization,
    name: "CircleGen",
    url: SITE_URL,
    logo: `${SITE_URL}/android-chrome-512x512.png`,
    sameAs: [GITHUB_URL],
    email: SITE_EMAIL,
    foundingDate: LAUNCH_DATE,
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": SCHEMA_IDS.website,
    name: "CircleGen",
    alternateName: ["PixelCircle", "pixelcircle.online"],
    url: SITE_URL,
    publisher: { "@id": SCHEMA_IDS.organization },
  };
}
