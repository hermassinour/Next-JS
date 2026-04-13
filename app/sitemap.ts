import type { MetadataRoute } from "next";
import { caseStudies, locales } from "@/data/portfolio";
import { getLocalizedPath } from "@/lib/locale";
import { siteOrigin } from "@/lib/metadata";

export const revalidate = 86400;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = locales.flatMap((locale) =>
    (["home", "about", "projects", "engineering", "contact"] as const).map((route) => ({
      url: `${siteOrigin}/${locale}${getLocalizedPath(locale, route)}`,
      lastModified: new Date(),
      changeFrequency: (route === "home" ? "weekly" : "monthly") as "weekly" | "monthly",
      priority: route === "home" ? 1 : route === "about" ? 0.8 : 0.7,
    })),
  );

  const projectRoutes = locales.flatMap((locale) =>
    caseStudies[locale].map((project) => ({
      url: `${siteOrigin}/${locale}${getLocalizedPath(locale, "projects")}/${project.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  );

  return [...staticRoutes, ...projectRoutes];
}
