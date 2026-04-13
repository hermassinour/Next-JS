"use client";

import { useEffect, useRef } from "react";
import { usePerformanceMode } from "@/hooks/use-performance-mode";
import { useCursorSystem } from "@/hooks/use-cursor-system";
import { useScrollSystem } from "@/hooks/use-scroll-system";
import { usePrefersReducedMotion } from "@/motion/use-prefers-reduced-motion";

const RING_RADIUS = 18;
const CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function PremiumCursor() {
  const reducedMotion = usePrefersReducedMotion();
  const { allowPremiumCursor } = usePerformanceMode();
  const isCoarsePointer = typeof window !== "undefined" ? window.matchMedia("(pointer: coarse)").matches : false;
  const { documentProgressRef, rawPointerRef, routeTransitionActive, smoothPointerRef, state } = useCursorSystem();
  const { isMobile, isScrolling } = useScrollSystem();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<SVGCircleElement | null>(null);
  const loaderRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const smoothRef = useRef({ x: 0, y: 0, visible: false });

  useEffect(() => {
    if (reducedMotion || !allowPremiumCursor || isCoarsePointer || isMobile) {
      return;
    }

    const root = rootRef.current;
    const ring = ringRef.current;
    const loader = loaderRef.current;
    const dot = dotRef.current;

    if (!root || !ring || !loader || !dot) {
      return;
    }

    let rafId = 0;
    let rotation = 0;
    let pulseUntil = 0;
    let clickUntil = 0;
    let ringDisplayProgress = 0;

    const handlePulse = () => {
      pulseUntil = performance.now() + 420;
    };

    const handlePointerDown = () => {
      clickUntil = performance.now() + 160;
    };

    window.addEventListener("portfolio:cursor-pulse", handlePulse as EventListener);
    window.addEventListener("pointerdown", handlePointerDown);

    const render = () => {
      const raw = rawPointerRef.current;
      const smooth = smoothRef.current;
      const progress = documentProgressRef.current;
      const baseScale =
        state === "loading"
          ? 1.08
          : state === "hero-focus"
            ? 1.16
            : state === "hover-button"
              ? 1.15
              : state === "hover-card"
                ? 1.12
                : state === "hover-link"
                  ? 1.1
                  : 1;

      const velocity = Math.min(Math.hypot(raw.x - smooth.x, raw.y - smooth.y), 48);
      const smoothing = state === "hover-button" || state === "hover-card" || state === "hover-link" ? 0.18 : 0.24;
      smooth.x += (raw.x - smooth.x) * smoothing;
      smooth.y += (raw.y - smooth.y) * smoothing;
      smooth.visible = raw.visible;
      const targetRotation = velocity > 0.4 ? Math.atan2(raw.y - smooth.y, raw.x - smooth.x) * (180 / Math.PI) : 0;
      rotation += (targetRotation - rotation) * 0.08;
      const pulseScale = performance.now() < pulseUntil ? 1.08 : 1;
      const compressionScale = performance.now() < clickUntil ? 0.9 : 1;
      const hoverGlowBoost = state === "hover-button" || state === "hover-card" || state === "hover-link" ? 1.06 : 1;
      ringDisplayProgress += (progress - ringDisplayProgress) * 0.08;
      const visible = raw.visible;

      root.style.opacity = visible ? "1" : "0";
      root.style.transform = `translate3d(${smooth.x}px, ${smooth.y}px, 0) translate(-50%, -50%) scale(${(baseScale * pulseScale * compressionScale).toFixed(3)}) rotate(${rotation.toFixed(2)}deg)`;
      ring.style.strokeDashoffset = `${(CIRCUMFERENCE * (1 - ringDisplayProgress)).toFixed(2)}`;
      ring.style.opacity = isScrolling ? `${0.46 * hoverGlowBoost}` : `${0.36 * hoverGlowBoost}`;
      ring.style.transform = `rotate(-90deg) scale(${(1 + Math.min(velocity / 240, 0.05)).toFixed(3)})`;
      loader.style.opacity = routeTransitionActive || state === "loading" ? "0.82" : "0";
      loader.style.transform = `translate3d(${smooth.x}px, ${smooth.y}px, 0) translate(-50%, -50%) scale(${(compressionScale * 0.92).toFixed(3)})`;
      dot.style.opacity = visible ? "1" : "0";
      dot.style.transform = `translate3d(${raw.x}px, ${raw.y}px, 0) translate(-50%, -50%) scale(${(performance.now() < clickUntil ? 0.8 : 1).toFixed(3)})`;

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.removeEventListener("portfolio:cursor-pulse", handlePulse as EventListener);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.cancelAnimationFrame(rafId);
    };
  }, [allowPremiumCursor, documentProgressRef, isCoarsePointer, isMobile, isScrolling, rawPointerRef, reducedMotion, routeTransitionActive, state]);

  if (reducedMotion || !allowPremiumCursor || isCoarsePointer || isMobile) {
    return null;
  }

  return (
    <>
      <div ref={rootRef} aria-hidden className="cursor-root">
        <svg className="cursor-ring-svg" viewBox="0 0 44 44">
          <circle className="cursor-ring-track" cx="22" cy="22" r={RING_RADIUS} />
          <circle
            ref={ringRef}
            className="cursor-ring-progress"
            cx="22"
            cy="22"
            r={RING_RADIUS}
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE}
          />
        </svg>
      </div>
      <div ref={dotRef} aria-hidden className="cursor-dot cursor-dot-outside" />
      <div ref={loaderRef} aria-hidden className="cursor-loader" />
    </>
  );
}
