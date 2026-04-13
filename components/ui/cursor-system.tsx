"use client";

import { useEffect, useRef } from "react";
import { useCursorSystem } from "@/hooks/use-cursor-system";
import { useScrollSystem } from "@/hooks/use-scroll-system";
import { usePrefersReducedMotion } from "@/motion/use-prefers-reduced-motion";

const MOTION_DEBUG = false;
const RING_RADIUS = 16;
const CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function CursorSystem() {
  const reducedMotion = usePrefersReducedMotion();
  const isCoarsePointer = typeof window !== "undefined" ? window.matchMedia("(pointer: coarse)").matches : false;
  const { documentProgressRef, rawPointerRef, routeTransitionActive, smoothPointerRef, state } = useCursorSystem();
  const { isScrolling } = useScrollSystem();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<SVGCircleElement | null>(null);
  const loaderRef = useRef<HTMLDivElement | null>(null);
  const debugRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion || isCoarsePointer) {
      return;
    }

    const root = rootRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const loader = loaderRef.current;

    if (!root || !dot || !ring || !loader) {
      return;
    }

    let rafId = 0;

    const render = () => {
      const raw = rawPointerRef.current;
      const smooth = smoothPointerRef.current;
      const visible = raw.visible;
      const progress = documentProgressRef.current;
      const scale =
        state === "hero-focus" ? 3.1 : state === "hover-button" ? 1.25 : state === "hover-card" ? 1.18 : state === "hover-link" ? 1.15 : 1;
      const ringOpacity = isScrolling ? 0.92 : 0.62;

      root.style.opacity = visible ? "1" : "0";
      dot.style.opacity = visible ? "1" : "0";
      loader.style.opacity = state === "loading" || routeTransitionActive ? "0.72" : "0";

      root.style.transform = `translate3d(${smooth.x}px, ${smooth.y}px, 0) translate(-50%, -50%) scale(${scale})`;
      dot.style.transform = `translate3d(${raw.x - smooth.x}px, ${raw.y - smooth.y}px, 0) translate(-50%, -50%)`;
      loader.style.transform = `translate3d(${smooth.x}px, ${smooth.y}px, 0) translate(-50%, -50%)`;
      ring.style.strokeDashoffset = `${(CIRCUMFERENCE * (1 - progress)).toFixed(2)}`;
      ring.style.opacity = `${ringOpacity}`;
      root.dataset.state = state;

      if (debugRef.current) {
        debugRef.current.textContent = `${state} ${(progress * 100).toFixed(0)}%`;
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [documentProgressRef, isCoarsePointer, isScrolling, rawPointerRef, reducedMotion, routeTransitionActive, smoothPointerRef, state]);

  if (reducedMotion || isCoarsePointer) {
    return null;
  }

  return (
    <>
      <div ref={rootRef} aria-hidden className="cursor-root">
        <svg className="cursor-ring-svg" viewBox="0 0 40 40" aria-hidden>
          <circle className="cursor-ring-track" cx="20" cy="20" r={RING_RADIUS} />
          <circle
            ref={ringRef}
            className="cursor-ring-progress"
            cx="20"
            cy="20"
            r={RING_RADIUS}
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE}
          />
        </svg>
      </div>
      <div ref={loaderRef} aria-hidden className="cursor-loader" />
      <div ref={dotRef} aria-hidden className="cursor-dot" />
      {MOTION_DEBUG ? <div ref={debugRef} className="cursor-debug" /> : null}
    </>
  );
}
