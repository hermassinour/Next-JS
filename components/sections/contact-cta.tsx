"use client";

import Link from "next/link";
import { motion, useTransform } from "framer-motion";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { SCENE_DURATIONS, ScrollSection, useScrollSection } from "@/components/layout/scroll-section";
import { siteConfig } from "@/data/site";
import { SceneReveal } from "@/motion/scene-reveal";

function ContactCtaContent() {
  const { sceneProgress } = useScrollSection();
  const opacity = useTransform(sceneProgress, [0, 0.1, 0.98], [0.38, 1, 1]);
  const y = useTransform(sceneProgress, [0, 0.1], [22, 0]);

  return (
    <motion.div style={{ opacity, y }}>
      <SceneReveal
        className="container-shell section-block"
        variant="sectionFadeScale"
        targetSelector="[data-reveal]"
        depthSelector="[data-depth]"
      >
        <div className="panel rounded-[2rem] px-6 py-10 md:px-10 md:py-14 contact-panel" data-reveal data-depth>
          <div className="grid gap-8 lg:grid-cols-[0.96fr_0.68fr] lg:items-start">
            <div className="space-y-5">
              <p className="eyebrow" data-reveal>
                Calm resolution
              </p>
              <h2 className="section-title max-w-3xl" data-reveal>
                Let’s build something that stays clear when complexity arrives.
              </h2>
              <p className="section-copy" data-reveal>
                {siteConfig.professionalSummary} {siteConfig.remoteCollaboration}
              </p>
            </div>
            <div className="space-y-5 lg:border-l lg:border-white/8 lg:pl-8" data-reveal>
              <div className="grid gap-3 sm:max-w-sm">
                <MagneticButton href="/contact" label="Open contact page" className="w-full" />
                <MagneticButton href={`mailto:${siteConfig.email}`} label="Email directly" className="w-full" />
              </div>
              <div className="grid gap-3 text-sm text-muted">
                <Link
                  href={`mailto:${siteConfig.email}`}
                  className="focus-ring inline-flex min-h-11 items-center hover:text-white"
                  aria-label={`Email ${siteConfig.name} at ${siteConfig.email}`}
                >
                  {siteConfig.email}
                </Link>
                <p className="max-w-sm text-sm leading-7 text-white/70">{siteConfig.contactPositioning}</p>
                <div className="flex flex-wrap items-center gap-6 border-t border-white/8 pt-3">
                  <Link href={siteConfig.socials.linkedin} target="_blank" className="focus-ring inline-flex min-h-11 items-center hover:text-white">
                    LinkedIn
                  </Link>
                  <Link href={siteConfig.socials.github} target="_blank" className="focus-ring inline-flex min-h-11 items-center hover:text-white">
                    GitHub
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SceneReveal>
    </motion.div>
  );
}

export function ContactCta() {
  return (
    <ScrollSection id="contact-cta" duration={SCENE_DURATIONS.contact} className="contact-scroll-section">
      <ContactCtaContent />
    </ScrollSection>
  );
}
