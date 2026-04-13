import type { Metadata } from "next";
import { siteCopy, siteProfile } from "@/data/portfolio";

export const siteOrigin = siteProfile.siteUrl;

const defaultCopy = siteCopy.en;

export const siteMetadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: defaultCopy.seo.siteTitle,
    template: defaultCopy.seo.titleTemplate,
  },
  description: defaultCopy.seo.description,
  applicationName: siteProfile.name,
  alternates: {
    canonical: "/en",
    languages: {
      en: "/en",
      fr: "/fr",
    },
  },
  openGraph: {
    type: "website",
    title: defaultCopy.seo.siteTitle,
    description: defaultCopy.seo.description,
    url: `${siteOrigin}/en`,
    siteName: siteProfile.name,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultCopy.seo.siteTitle,
    description: defaultCopy.seo.description,
  },
  robots: {
    index: true,
    follow: true,
  },
  keywords: [...defaultCopy.seo.keywords, ...siteCopy.fr.seo.keywords],
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/favicon-180.png", sizes: "180x180", type: "image/png" }],
  },
};

