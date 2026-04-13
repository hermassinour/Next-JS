"use client";

import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { siteCopy, siteProfile, type Locale } from "@/data/portfolio";
import { isLocale, resolveRouteKeyFromPath, withLocalizedRoute } from "@/lib/locale";
import { LanguageSwitcher } from "@/components/portfolio/language-switcher";
import { ThemeToggle } from "@/components/portfolio/theme-toggle";
import { TransitionLink } from "@/motion/transition-link";

function getLocaleFromPathname(pathname: string): Locale {
  const [firstSegment] = pathname.split("/").filter(Boolean);
  return isLocale(firstSegment ?? "") ? (firstSegment as Locale) : "en";
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const locale = getLocaleFromPathname(pathname);
  const copy = siteCopy[locale];

  const links = useMemo(
    () =>
      copy.nav.map((item) => ({
        ...item,
        href: withLocalizedRoute(locale, item.href === "" ? "home" : item.href.slice(1) as "about" | "projects" | "engineering" | "blog" | "contact"),
      })),
    [copy.nav, locale],
  );

  const activeRoute = resolveRouteKeyFromPath(locale, pathname);
  const isActive = (href: string) => resolveRouteKeyFromPath(locale, href) === activeRoute;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-[color:color-mix(in_srgb,var(--background-elevated)_90%,transparent)] shadow-[0_10px_30px_rgba(0,0,0,0.12)]">
      <div className="container-shell flex min-h-[72px] items-center justify-between gap-3 py-3 sm:min-h-[76px] sm:gap-4">
        <TransitionLink href={withLocalizedRoute(locale, "home")} className="focus-ring flex min-w-0 flex-1 items-center gap-2.5 sm:flex-none sm:gap-3" aria-label="Go to homepage">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-panel font-mono text-xs text-accent sm:h-10 sm:w-10">
            NH
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold uppercase tracking-[0.14em] text-foreground sm:text-sm">{siteProfile.name}</p>
            <p className="truncate text-[0.7rem] text-muted sm:text-xs">{copy.positioning}</p>
          </div>
        </TransitionLink>

        <nav aria-label="Primary" className="hidden items-center gap-2 lg:flex">
          {links.map((link) => (
            <TransitionLink
              key={link.href}
              href={link.href}
              className="focus-ring whitespace-nowrap rounded-full px-4 py-2 text-sm text-muted transition hover:text-foreground"
              data-active={isActive(link.href) ? "true" : "false"}
              aria-current={isActive(link.href) ? "page" : undefined}
            >
              {link.label}
            </TransitionLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher locale={locale} />
          <ThemeToggle />
        </div>

        <button
          type="button"
          className="focus-ring inline-flex min-h-11 shrink-0 items-center justify-center rounded-full border border-border bg-panel px-3 text-foreground sm:px-4 lg:hidden"
          onClick={() => setMenuOpen((current) => !current)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen ? (
        <div className="border-t border-border bg-background-elevated/95 lg:hidden">
          <div className="container-shell grid gap-3 py-4">
            {links.map((link) => (
              <TransitionLink
                key={link.href}
                href={link.href}
                className="focus-ring rounded-[1rem] border border-border bg-panel px-4 py-3 text-sm text-foreground"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </TransitionLink>
            ))}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <LanguageSwitcher locale={locale} />
              <ThemeToggle />
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
