"use client";

import { Languages } from "lucide-react";
import { usePathname } from "next/navigation";
import { siteCopy, type Locale } from "@/data/portfolio";
import { getAlternateLocale, resolveRouteKeyFromPath, stripLocalePrefix, withLocalizedRoute } from "@/lib/locale";
import { TransitionLink } from "@/motion/transition-link";

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const targetLocale = getAlternateLocale(locale);
  const nextPath = stripLocalePrefix(pathname);
  const routeKey = resolveRouteKeyFromPath(locale, pathname);
  const suffix = nextPath === "/" ? "" : nextPath.replace(/^\/(case-studies|etudes-de-cas|engineering|ingenierie|blog|contact)/, "");
  const href = `${withLocalizedRoute(targetLocale, routeKey)}${suffix}`;

  return (
    <TransitionLink
      href={href}
      className="focus-ring inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-panel px-4 text-sm leading-none text-foreground transition hover:bg-panel-strong"
      aria-label={`${siteCopy[locale].labels.languageLabel}: ${siteCopy[targetLocale].localeLabel}`}
    >
      <Languages className="h-4 w-4" />
      <span>{siteCopy[targetLocale].localeLabel}</span>
    </TransitionLink>
  );
}
