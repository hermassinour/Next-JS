"use client";

import { useEffect, useRef } from "react";
import { useCursorStore } from "@/motion/cursor-store";
import { usePrefersReducedMotion } from "@/motion/use-prefers-reduced-motion";

export function CursorSystem() {
  const reducedMotion = usePrefersReducedMotion();
  const { interactiveRef, loading, pointerRef, setInteractive, setLoading, setPointer, setVariant, setVisible, variantRef } =
    useCursorStore();
  const dotRef = useRef<HTMLDivElement | null>(null);
  const haloRef = useRef<HTMLDivElement | null>(null);
  const loaderRef = useRef<HTMLDivElement | null>(null);
  const progressTargetRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const pulseRef = useRef(0);

  useEffect(() => {
    if (reducedMotion || window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const dot = dotRef.current;
    const halo = haloRef.current;
    const loader = loaderRef.current;

    if (!dot || !halo || !loader) {
      return;
    }

    let haloX = pointerRef.current.visible ? pointerRef.current.x : 0;
    let haloY = pointerRef.current.visible ? pointerRef.current.y : 0;
    let rafId = 0;

    const interactiveSelector = "a, button, summary, [data-cursor]";

    const handleMove = (event: MouseEvent) => {
      setPointer(event.clientX, event.clientY);
      setVisible(true);
      document.documentElement.style.setProperty("--pointer-x", `${((event.clientX / window.innerWidth) * 100).toFixed(2)}%`);
      document.documentElement.style.setProperty("--pointer-y", `${((event.clientY / window.innerHeight) * 100).toFixed(2)}%`);
    };

    const handleOver = (event: Event) => {
      const target = event.target as HTMLElement | null;
      const interactiveTarget = target?.closest(interactiveSelector) as HTMLElement | null;
      const variant = (interactiveTarget?.dataset.cursor as "interactive" | "hero" | "card" | undefined) ?? "default";
      setInteractive(Boolean(interactiveTarget));
      setVariant(variant);
    };

    const handleRouteStart = () => {
      setLoading(true);
    };

    const handleRouteComplete = () => {
      setLoading(false);
    };

    const handleScroll = () => {
      const doc = document.documentElement;
      const scrollable = Math.max(doc.scrollHeight - window.innerHeight, 1);
      progressTargetRef.current = Math.max(0, Math.min(window.scrollY / scrollable, 1));
    };

    const handleSceneEnter = () => {
      pulseRef.current = 1;
    };

    const render = () => {
      const { x, y, visible } = pointerRef.current;
      const velocity = Math.min(Math.abs(Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--scroll-velocity") || "0")), 1.5);
      const variant = variantRef.current;
      const scale = variant === "hero" ? 3.4 : variant === "card" ? 2.15 : interactiveRef.current ? 1.8 : 1;
      const loaderScale = variant === "hero" ? 1.18 : interactiveRef.current ? 1 : 0.76;
      const blur = variant === "hero" ? 12 + velocity * 8 : 0;

      haloX += (x - haloX) * 0.12;
      haloY += (y - haloY) * 0.12;
      smoothProgressRef.current += (progressTargetRef.current - smoothProgressRef.current) * 0.12;
      pulseRef.current *= 0.9;

      dot.style.opacity = visible ? "1" : "0";
      halo.style.opacity = visible ? "1" : "0";

      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      halo.style.transform = `translate3d(${haloX}px, ${haloY}px, 0) translate(-50%, -50%) scale(${scale})`;
      halo.style.filter = `blur(${blur}px)`;
      halo.style.setProperty("--cursor-progress-angle", `${(smoothProgressRef.current * 360).toFixed(2)}deg`);
      halo.style.setProperty("--cursor-pulse", pulseRef.current.toFixed(3));
      loader.style.transform = `translate3d(${haloX}px, ${haloY}px, 0) translate(-50%, -50%) scale(${loading ? 1 : loaderScale})`;
      loader.style.opacity = loading ? "0.7" : "0";
      dot.dataset.variant = variant;
      halo.dataset.variant = variant;

      rafId = window.requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseover", handleOver);
    window.addEventListener("portfolio:route-start", handleRouteStart);
    window.addEventListener("portfolio:route-complete", handleRouteComplete);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("portfolio:scene-enter", handleSceneEnter);
    handleScroll();
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseover", handleOver);
      window.removeEventListener("portfolio:route-start", handleRouteStart);
      window.removeEventListener("portfolio:route-complete", handleRouteComplete);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("portfolio:scene-enter", handleSceneEnter);
      window.cancelAnimationFrame(rafId);
    };
  }, [interactiveRef, loading, pointerRef, reducedMotion, setInteractive, setLoading, setPointer, setVariant, setVisible, variantRef]);

  if (reducedMotion) {
    return null;
  }

  return (
    <>
      <div ref={haloRef} aria-hidden className="cursor-halo" />
      <div ref={loaderRef} aria-hidden className="cursor-loader" />
      <div ref={dotRef} aria-hidden className="cursor-dot" />
    </>
  );
}
