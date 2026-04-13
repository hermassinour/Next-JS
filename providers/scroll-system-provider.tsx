"use client";

import Lenis from "lenis";
import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { motionValue, type MotionValue } from "framer-motion";
import { usePathname } from "next/navigation";
import {
  getDocumentProgress,
  isLargeWheelSpike,
  lerp,
  normalizeScrollVelocity,
  normalizeWheelDelta,
  SCROLL_SETTLE_LERP,
  SCENE_TRANSITION_LERP,
  SCROLL_LERP,
  SCROLL_SPIKE_LERP,
} from "@/motion/scroll-engine";
import { usePerformanceMode } from "@/hooks/use-performance-mode";

const MOTION_DEBUG = false;

type ScrollDirection = "up" | "down" | "idle";

type ScrollSystemContextValue = {
  lenis: Lenis | null;
  scrollY: MotionValue<number>;
  scrollVelocity: MotionValue<number>;
  documentProgress: MotionValue<number>;
  isScrolling: boolean;
  direction: ScrollDirection;
  viewportHeight: number;
  viewportWidth: number;
  documentHeight: number;
  isMobile: boolean;
};

const ScrollSystemContext = createContext<ScrollSystemContextValue | null>(null);

export function ScrollSystemProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { allowSmoothScroll } = usePerformanceMode();
  const lenisRef = useRef<Lenis | null>(null);
  const scrollY = useMemo(() => motionValue(0), []);
  const scrollVelocity = useMemo(() => motionValue(0), []);
  const documentProgress = useMemo(() => motionValue(0), []);
  const scrollTargetRef = useRef(0);
  const velocityTargetRef = useRef(0);
  const scrollingTimeoutRef = useRef<number | null>(null);
  const spikeUntilRef = useRef(0);
  const frictionUntilRef = useRef(0);
  const settleUntilRef = useRef(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [direction, setDirection] = useState<ScrollDirection>("idle");
  const [viewportHeight, setViewportHeight] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(0);
  const [documentHeight, setDocumentHeight] = useState(0);
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);
  const isMobile = viewportWidth > 0 && viewportWidth < 1024;
  const useNativeScroll = !allowSmoothScroll || isMobile;

  useEffect(() => {
    const updateDimensions = () => {
      const nextViewport = window.innerHeight;
      const nextWidth = window.innerWidth;
      const nextDocument = document.documentElement.scrollHeight;
      setViewportHeight(nextViewport);
      setViewportWidth(nextWidth);
      setDocumentHeight(nextDocument);
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);

    return () => {
      window.removeEventListener("resize", updateDimensions);
    };
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }

    document.documentElement.dataset.mobileMode = isMobile ? "true" : "false";

    return () => {
      delete document.documentElement.dataset.mobileMode;
    };
  }, [isMobile]);

  useEffect(() => {
    const lastValues = new Map<string, string>();

    const updateCSSVars = (nextScrollY: number, nextVelocity: number, nextProgress: number) => {
      const nextEntries = [
        ["--scroll-progress", nextProgress.toFixed(4)],
        ["--scroll-velocity", nextVelocity.toFixed(4)],
        ["--scroll-velocity-abs", Math.min(Math.abs(nextVelocity), 1.5).toFixed(4)],
        ["--scroll-friction", `${performance.now() < frictionUntilRef.current ? 1 : 0}`],
        ["--scroll-spike", `${performance.now() < spikeUntilRef.current ? 1 : 0}`],
        ["--scroll-y", nextScrollY.toFixed(2)],
      ] as const;

      for (const [property, value] of nextEntries) {
        if (lastValues.get(property) === value) {
          continue;
        }

        document.documentElement.style.setProperty(property, value);
        lastValues.set(property, value);
      }
    };

    let rafId = 0;

    const startScrollingPulse = (velocity: number) => {
      if (Math.abs(velocity) > 0.001) {
        setIsScrolling(true);
        setDirection(velocity > 0 ? "down" : "up");

        if (scrollingTimeoutRef.current) {
          window.clearTimeout(scrollingTimeoutRef.current);
        }

        scrollingTimeoutRef.current = window.setTimeout(() => {
          setIsScrolling(false);
          setDirection("idle");
          settleUntilRef.current = performance.now() + 180;
          velocityTargetRef.current = 0;
          scrollingTimeoutRef.current = null;
        }, 120);
      }
    };

    if (useNativeScroll) {
      const handleNativeScroll = () => {
        const nextScrollY = window.scrollY;
        const nextProgress = getDocumentProgress(nextScrollY, document.documentElement.scrollHeight, window.innerHeight);

        scrollTargetRef.current = nextScrollY;
        velocityTargetRef.current = normalizeScrollVelocity(nextScrollY - scrollY.get());
        scrollY.set(nextScrollY);
        scrollVelocity.set(velocityTargetRef.current);
        documentProgress.set(nextProgress);
        updateCSSVars(nextScrollY, velocityTargetRef.current, nextProgress);
        startScrollingPulse(velocityTargetRef.current);
      };

      handleNativeScroll();
      window.addEventListener("scroll", handleNativeScroll, { passive: true });

      return () => {
        window.removeEventListener("scroll", handleNativeScroll);
      };
    }

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.02,
    });

    lenisRef.current = lenis;
    const frameId = window.requestAnimationFrame(() => {
      setLenisInstance(lenis);
    });

    const onScroll = ({ scroll, velocity }: { scroll: number; velocity: number }) => {
      scrollTargetRef.current = scroll;
      velocityTargetRef.current = normalizeScrollVelocity(velocity);
      startScrollingPulse(velocityTargetRef.current);
    };

    lenis.on("scroll", onScroll);

    const handleWheel = (event: WheelEvent) => {
      const wheelDelta = normalizeWheelDelta(event.deltaY, event.deltaMode);

      if (isLargeWheelSpike(wheelDelta)) {
        spikeUntilRef.current = performance.now() + 220;
      }
    };

    const handleSceneEnter = () => {
      frictionUntilRef.current = performance.now() + 200;
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("portfolio:scene-enter", handleSceneEnter as EventListener);

    const raf = (time: number) => {
      lenis.raf(time);

      const now = performance.now();
      const lerpFactor =
        now < spikeUntilRef.current
          ? SCROLL_SPIKE_LERP
          : now < frictionUntilRef.current
            ? SCENE_TRANSITION_LERP
            : now < settleUntilRef.current
              ? SCROLL_SETTLE_LERP
              : SCROLL_LERP;
      const currentScroll = lerp(scrollY.get(), scrollTargetRef.current, lerpFactor);
      const velocityLerp = now < settleUntilRef.current ? 0.1 : lerpFactor;
      const currentVelocity = lerp(scrollVelocity.get(), velocityTargetRef.current, velocityLerp);
      const currentProgress = getDocumentProgress(currentScroll, document.documentElement.scrollHeight, window.innerHeight);

      scrollY.set(currentScroll);
      scrollVelocity.set(currentVelocity);
      documentProgress.set(currentProgress);
      updateCSSVars(currentScroll, currentVelocity, currentProgress);

      rafId = window.requestAnimationFrame(raf);
    };

    scrollTargetRef.current = window.scrollY;
    rafId = window.requestAnimationFrame(raf);

    if (MOTION_DEBUG) {
      console.debug("[scroll-system] initialized");
    }

    return () => {
      if (scrollingTimeoutRef.current) {
        window.clearTimeout(scrollingTimeoutRef.current);
      }
      window.cancelAnimationFrame(frameId);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("portfolio:scene-enter", handleSceneEnter as EventListener);
      lenis.off("scroll", onScroll);
      lenis.destroy();
      lenisRef.current = null;
      window.requestAnimationFrame(() => {
        setLenisInstance(null);
      });
    };
  }, [documentProgress, scrollVelocity, scrollY, useNativeScroll]);

  useEffect(() => {
    if (useNativeScroll) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    lenisRef.current?.scrollTo(0, { immediate: true });
    scrollTargetRef.current = 0;
    scrollY.set(0);
    scrollVelocity.set(0);
    documentProgress.set(0);
  }, [documentProgress, pathname, scrollVelocity, scrollY, useNativeScroll]);

  const value = useMemo<ScrollSystemContextValue>(
    () => ({
      lenis: lenisInstance,
      scrollY,
      scrollVelocity,
      documentProgress,
      isScrolling,
      direction,
      viewportHeight,
      viewportWidth,
      documentHeight,
      isMobile,
    }),
    [direction, documentHeight, documentProgress, isMobile, isScrolling, lenisInstance, scrollVelocity, scrollY, viewportHeight, viewportWidth],
  );

  return <ScrollSystemContext.Provider value={value}>{children}</ScrollSystemContext.Provider>;
}

export function useScrollSystemContext() {
  const context = useContext(ScrollSystemContext);

  if (!context) {
    throw new Error("useScrollSystem must be used within ScrollSystemProvider");
  }

  return context;
}
