"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { siteCopy, siteProfile, type Locale } from "@/data/portfolio";
import { isLocale, withLocalizedRoute } from "@/lib/locale";

export function SiteFooter() {
  const pathname = usePathname();
  const [firstSegment] = pathname.split("/").filter(Boolean);
  const locale: Locale = isLocale(firstSegment ?? "") ? (firstSegment as Locale) : "en";
  const copy = siteCopy[locale];

  return (
    <footer className="border-t border-white/8 py-12">
      <div className="container-shell grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div className="space-y-4">
          <p className="eyebrow">{copy.labels.contactEyebrow}</p>
          <h2 className="max-w-2xl text-[clamp(2rem,7vw,2.5rem)] font-medium tracking-[-0.05em] text-white">
            {copy.home.recruiterTitle}
          </h2>
          <p className="max-w-2xl text-base leading-8 text-muted">{copy.home.recruiterText}</p>
        </div>

        <div className="grid gap-3 text-sm text-muted sm:justify-items-start lg:justify-items-end">
          <Link href={siteProfile.socialLinks.email} className="focus-ring break-all hover:text-white sm:break-normal">
            {siteProfile.email}
          </Link>
          <p>{siteProfile.phone}</p>
          <Link href={siteProfile.socialLinks.linkedin} target="_blank" className="focus-ring hover:text-white">
            LinkedIn
          </Link>
          <Link href={withLocalizedRoute(locale, "contact")} className="focus-ring hover:text-white">
            {copy.labels.contact}
          </Link>
          <p>{copy.availability}</p>
        </div>
      </div>
    </footer>
  );
}
