"use client";

import { usePerformanceMode } from "@/hooks/use-performance-mode";

export function AnimatedBackground() {
  const { allowAmbientEffects, isLightMode } = usePerformanceMode();

  return (
    <>
      <div aria-hidden className="global-radial-glow" />
      <div aria-hidden className="global-vignette" />
      {allowAmbientEffects ? <div aria-hidden className="ambient-light ambient-light-primary" /> : null}
      {!isLightMode ? <div aria-hidden className="ambient-light ambient-light-secondary" /> : null}
      {!isLightMode ? <div aria-hidden className="ambient-light ambient-light-tertiary" /> : null}
      {!isLightMode ? (
        <div aria-hidden className="memory-node-field">
          <span className="memory-node memory-node-a" />
          <span className="memory-node memory-node-b" />
          <span className="memory-node memory-node-c" />
          <span className="memory-node memory-node-d" />
        </div>
      ) : null}
      {!isLightMode ? <div aria-hidden className="grid-pulse-overlay" /> : null}
      {!isLightMode ? <div aria-hidden className="drift-glow drift-glow-left" /> : null}
      {!isLightMode ? <div aria-hidden className="drift-glow drift-glow-right" /> : null}
      <div aria-hidden className="noise-overlay" />
    </>
  );
}
