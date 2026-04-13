import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { PageTransitionShell } from "@/motion/page-transition";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { FaviconController } from "@/components/system/favicon-controller";
import { PremiumCursor } from "@/components/ui/premium-cursor";
import { TouchFeedback } from "@/components/system/touch-feedback";
import { bodyFont, headingFont, monoFont } from "@/lib/fonts";
import { siteMetadata } from "@/lib/metadata";
import { AnimatedBackground } from "@/motion/animated-background";
import { CursorSystemProvider } from "@/providers/cursor-system-provider";
import { PerformanceModeProvider } from "@/providers/performance-mode-provider";
import { ScrollSystemProvider } from "@/providers/scroll-system-provider";
import { siteCopy, siteProfile } from "@/data/portfolio";

export const metadata: Metadata = siteMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link id="site-favicon-svg" rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="icon" sizes="32x32" href="/favicon-32.png" />
        <link rel="apple-touch-icon" href="/favicon-180.png" />
      </head>
      <body suppressHydrationWarning className={`${headingFont.variable} ${bodyFont.variable} ${monoFont.variable} page-shell`}>
        <Script
          id="structured-data"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@graph": [
                {
                  "@context": "https://schema.org",
                  "@type": "Person",
                  name: siteProfile.name,
                  jobTitle: siteCopy.en.role,
                  address: {
                    "@type": "PostalAddress",
                    addressCountry: "Tunisia",
                  },
                  url: siteProfile.siteUrl,
                  email: siteProfile.email,
                  sameAs: [siteProfile.socialLinks.linkedin].filter(Boolean),
                },
                {
                  "@context": "https://schema.org",
                  "@type": "SoftwareEngineer",
                  name: siteProfile.name,
                  description: siteCopy.en.seo.description,
                  url: siteProfile.siteUrl,
                  knowsAbout: [
                    "Angular",
                    "Spring Boot",
                    "React",
                    "ASP.NET",
                    "Docker",
                    "Python",
                    "SQL",
                  ],
                },
              ],
            }),
          }}
        />
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const stored = localStorage.getItem('portfolio-theme');
                if (stored === 'light' || stored === 'dark') {
                  document.documentElement.dataset.theme = stored;
                }
              } catch (error) {}
            `,
          }}
        />
        <PerformanceModeProvider>
          <ScrollSystemProvider>
            <CursorSystemProvider>
              <FaviconController />
              <AnimatedBackground />
              <PremiumCursor />
              <TouchFeedback />
              <SiteHeader />
              <PageTransitionShell>{children}</PageTransitionShell>
              <SiteFooter />
            </CursorSystemProvider>
          </ScrollSystemProvider>
        </PerformanceModeProvider>
      </body>
    </html>
  );
}
