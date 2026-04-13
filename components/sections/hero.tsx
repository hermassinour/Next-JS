"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { ScrollScene } from "@/components/layout/scroll-scene";
import { usePerformanceMode } from "@/hooks/use-performance-mode";
import { useScrollSystem } from "@/hooks/use-scroll-system";
import { ButtonLink } from "@/components/ui/button-link";
import { HeroSceneSlot } from "@/components/sections/hero-scene-slot";
import { heroHeadlineVariations, heroSupportingStatements, siteConfig } from "@/data/site";
import { HeroText } from "@/motion/hero-text";

function HeroContent({
  progress,
  onPointerMove,
  onPointerLeave,
}: {
  progress: number;
  onPointerMove: (event: React.PointerEvent<HTMLElement>) => void;
  onPointerLeave: (event: React.PointerEvent<HTMLElement>) => void;
}) {
  const contentOpacity = progress < 0.86 ? 1 : 1 - ((progress - 0.86) / 0.14) * 0.22;
  const contentY = progress < 0.28 ? 8 - (progress / 0.28) * 8 : -22 * ((progress - 0.28) / 0.72);
  const fieldScale = 1.08 - Math.min(progress / 0.42, 1) * 0.08;
  const fieldOpacity = 1 - Math.max(progress - 0.82, 0) * 0.22;
  const gridOpacity = Math.max(0.08, 0.1 + Math.min(progress / 0.72, 1) * 0.04 - Math.max(progress - 0.9, 0) * 0.2);
  const farDrift = (progress * -4.8).toFixed(2);
  const lightDrift = (progress * 2.4).toFixed(2);
  const nodeDrift = (progress * -4).toFixed(2);
  const heroIntensity = (1 - progress * 0.42).toFixed(4);

  return (
    <section
      className="hero-shell"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      data-cursor="hero"
      style={{
        ["--hero-progress" as string]: progress.toFixed(4),
        ["--hero-intensity" as string]: heroIntensity,
        ["--hero-far-drift-x" as string]: `${farDrift}px`,
        ["--hero-light-drift-x" as string]: `${lightDrift}px`,
        ["--hero-node-drift-x" as string]: `${nodeDrift}px`,
      }}
    >
      <motion.div className="hero-visual-column" style={{ opacity: fieldOpacity, scale: fieldScale }}>
        <div className="hero-light-band hero-light-band-a" aria-hidden />
        <div className="hero-light-band hero-light-band-b" aria-hidden />
        <div className="hero-light-band hero-light-band-c" aria-hidden />
        <div className="hero-distortion-field" aria-hidden />
        <motion.div className="hero-grid-plane" style={{ opacity: gridOpacity }} aria-hidden />
        <HeroSceneSlot />
        <div className="hero-vignette" aria-hidden />
        <div className="hero-grain" aria-hidden />
      </motion.div>

      <motion.div className="hero-grid" style={{ opacity: contentOpacity, y: contentY }}>
        <div className="container-shell hero-grid-inner">
          <div className="hero-copy-column space-y-8">
            <p className="eyebrow">
              {siteConfig.role} / {siteConfig.positioning} / {siteConfig.availability}
            </p>

            <HeroText title={heroHeadlineVariations[0]} copy={heroSupportingStatements[0]} />

            <div className="hero-actions flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
              <ButtonLink href="/projects">View projects</ButtonLink>
              <ButtonLink href="/contact" variant="ghost">
                Start a conversation
              </ButtonLink>
              <a
                href={`mailto:${siteConfig.email}`}
                className="focus-ring inline-flex min-h-12 items-center rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-sm uppercase tracking-[0.12em] text-white transition hover:border-white/20 hover:bg-white/[0.06]"
                aria-label={`Email ${siteConfig.name} at ${siteConfig.email}`}
                data-cursor="interactive"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export function Hero() {
  const { isMobile } = useScrollSystem();
  const { isLightMode } = usePerformanceMode();
  const frameRef = useRef(0);
  const pendingPointerRef = useRef<{ element: HTMLElement; x: number; y: number; shiftX: number; shiftY: number } | null>(null);

  useEffect(() => {
    return () => {
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (isMobile || isLightMode) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    const shiftX = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
    const shiftY = ((event.clientY - rect.top) / rect.height - 0.5) * 10;

    pendingPointerRef.current = {
      element: event.currentTarget,
      x,
      y,
      shiftX,
      shiftY,
    };

    if (frameRef.current) {
      return;
    }

    frameRef.current = window.requestAnimationFrame(() => {
      const next = pendingPointerRef.current;
      frameRef.current = 0;

      if (!next) {
        return;
      }

      next.element.style.setProperty("--hero-pointer-x", `${next.x}%`);
      next.element.style.setProperty("--hero-pointer-y", `${next.y}%`);
      next.element.style.setProperty("--hero-shift-x", `${next.shiftX.toFixed(2)}px`);
      next.element.style.setProperty("--hero-shift-y", `${next.shiftY.toFixed(2)}px`);
    });
  };

  const handlePointerLeave = (event: React.PointerEvent<HTMLElement>) => {
    pendingPointerRef.current = null;

    if (frameRef.current) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
    }

    event.currentTarget.style.setProperty("--hero-pointer-x", "50%");
    event.currentTarget.style.setProperty("--hero-pointer-y", "50%");
    event.currentTarget.style.setProperty("--hero-shift-x", "0px");
    event.currentTarget.style.setProperty("--hero-shift-y", "0px");
  };

  if (isMobile) {
    return (
      <section id="home" className="hero-shell hero-shell-mobile mobile-story-section">
        <div className="hero-visual-column">
          <HeroSceneSlot />
          <div className="hero-vignette" aria-hidden />
        </div>

        <div className="hero-grid hero-grid-mobile">
          <div className="container-shell hero-grid-inner">
            <div className="hero-copy-column hero-copy-column-mobile space-y-6">
              <p className="eyebrow">
                {siteConfig.role} / {siteConfig.positioning} / {siteConfig.availability}
              </p>

              <HeroText title={heroHeadlineVariations[0]} copy={heroSupportingStatements[0]} />

              <div className="hero-actions hero-actions-mobile flex flex-col gap-3">
                <ButtonLink href="/projects">View projects</ButtonLink>
                <ButtonLink href="/contact" variant="ghost">
                  Start a conversation
                </ButtonLink>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="focus-ring inline-flex min-h-[52px] w-full items-center justify-between rounded-[1.1rem] border border-white/10 bg-white/[0.04] px-5 py-3 text-sm uppercase tracking-[0.12em] text-white"
                  aria-label={`Email ${siteConfig.name} at ${siteConfig.email}`}
                  data-touch-target="true"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <ScrollScene id="hero" durationVH={120} className="hero-scroll-section">
      {({ progress }) => <HeroContent progress={progress} onPointerMove={handlePointerMove} onPointerLeave={handlePointerLeave} />}
    </ScrollScene>
  );
}
