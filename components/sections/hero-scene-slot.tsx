"use client";

import dynamic from "next/dynamic";
import { useScrollSystem } from "@/hooks/use-scroll-system";

const HeroTopologyScene = dynamic(
  () => import("@/components/hero/magnetic-field").then((module) => module.MagneticField),
  {
    ssr: false,
    loading: () => null,
  },
);

export function HeroSceneSlot() {
  const { isMobile } = useScrollSystem();

  if (isMobile) {
    return (
      <div className="hero-field-shell" aria-hidden>
        <div className="hero-field hero-field-mobile">
          <div className="hero-field-grid" />
          <span className="hero-mobile-node hero-mobile-node-a" />
          <span className="hero-mobile-node hero-mobile-node-b" />
          <span className="hero-mobile-node hero-mobile-node-c" />
          <span className="hero-mobile-line hero-mobile-line-a" />
          <span className="hero-mobile-line hero-mobile-line-b" />
        </div>
      </div>
    );
  }

  return (
    <div className="hero-field-shell" aria-hidden>
      <div className="hero-field hero-scene-fallback">
        <div className="hero-field-grid" />
        <div className="hero-fallback-core" />
        <div className="hero-fallback-ring hero-fallback-ring-a" />
        <div className="hero-fallback-ring hero-fallback-ring-b" />
        <div className="hero-fallback-line hero-fallback-line-a" />
        <div className="hero-fallback-line hero-fallback-line-b" />
      </div>
      <HeroTopologyScene />
    </div>
  );
}
