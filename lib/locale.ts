import type { Locale } from "@/data/portfolio";
import { locales } from "@/data/portfolio";

export type RouteKey = "home" | "about" | "projects" | "engineering" | "blog" | "contact";

const localizedPaths: Record<Locale, Record<RouteKey, string>> = {
  en: {
    home: "",
    about: "/about",
    projects: "/projects",
    engineering: "/skills",
    blog: "/learning",
    contact: "/contact",
  },
  fr: {
    home: "",
    about: "/a-propos",
    projects: "/projets",
    engineering: "/competences",
    blog: "/formations",
    contact: "/contact",
  },
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === "en" ? "fr" : "en";
}

export function withLocale(locale: Locale, path = "") {
  return `/${locale}${path}`;
}

export function getLocalizedPath(locale: Locale, route: RouteKey) {
  return localizedPaths[locale][route];
}

export function withLocalizedRoute(locale: Locale, route: RouteKey) {
  return withLocale(locale, getLocalizedPath(locale, route));
}

export function stripLocalePrefix(pathname: string) {
  const segments = pathname.split("/").filter(Boolean);
  if (segments[0] === "en" || segments[0] === "fr") {
    return `/${segments.slice(1).join("/")}`.replace(/\/$/, "") || "/";
  }

  return pathname;
}

export function resolveRouteKeyFromPath(locale: Locale, pathname: string): RouteKey {
  const stripped = stripLocalePrefix(pathname);
  const entries = Object.entries(localizedPaths[locale]) as Array<[RouteKey, string]>;
  const matched = entries.find(([, path]) => (path || "/") === stripped || (path && stripped.startsWith(`${path}/`)));
  return matched?.[0] ?? "home";
}
