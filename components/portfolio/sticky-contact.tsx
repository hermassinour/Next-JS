"use client";

import { Mail } from "lucide-react";
import { siteProfile, type Locale } from "@/data/portfolio";

export function StickyContactButton({ label }: { label: string; locale: Locale }) {
  return (
    <a
      href={siteProfile.socialLinks.email}
      className="focus-ring fixed bottom-4 right-3 z-40 inline-flex min-h-12 max-w-[calc(100vw-1.5rem)] items-center gap-2 rounded-full border border-border bg-[color:color-mix(in_srgb,var(--background-elevated)_96%,transparent)] px-4 text-sm font-medium text-foreground shadow-[0_14px_30px_rgba(0,0,0,0.16)] transition hover:bg-[color:color-mix(in_srgb,var(--background-elevated)_100%,transparent)] sm:bottom-5 sm:right-5 sm:max-w-none sm:px-5"
      aria-label={label}
    >
      <Mail className="h-4 w-4" />
      <span className="truncate">{label}</span>
    </a>
  );
}
