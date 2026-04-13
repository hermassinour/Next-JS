import type { Metadata } from "next";
import { siteOrigin } from "@/lib/metadata";
import type { Locale } from "@/data/portfolio";

export function buildLocaleMetadata(locale: Locale, path: string, metadata: Metadata): Metadata {
  return {
    ...metadata,
    alternates: {
      canonical: `${siteOrigin}/${locale}${path}`,
      languages: {
        en: `${siteOrigin}/en${path}`,
        fr: `${siteOrigin}/fr${path}`,
      },
    },
    openGraph: {
      ...metadata.openGraph,
      url: `${siteOrigin}/${locale}${path}`,
      locale: locale === "fr" ? "fr_FR" : "en_US",
    },
  };
}

