"use client";

import type { CSSProperties, RefObject } from "react";
import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValue, useMotionValueEvent, type MotionValue } from "framer-motion";
import { remapSceneProgress } from "@/motion/scroll-engine";
import { useScrollSystem } from "@/hooks/use-scroll-system";
import { getSceneProgress } from "@/utils/motion/get-scene-progress";

const MOTION_DEBUG = false;
export const SCENE_DURATIONS = {
  hero: 1.2,
  philosophy: 4.2,
  workflow: 4.8,
  techDepthMap: 2.6,
  projectsIntro: 1.4,
  contact: 1,
} as const;

type ScrollSectionContextValue = {
  id: string;
  sectionRef: RefObject<HTMLElement | null>;
  stickyRef: RefObject<HTMLDivElement | null>;
  innerRef: RefObject<HTMLDivElement | null>;
  scrollYProgress: MotionValue<number>;
  sceneProgress: MotionValue<number>;
  debugEnabled: boolean;
};

const ScrollSectionContext = createContext<ScrollSectionContextValue | null>(null);

type ScrollSectionProps = {
  id: string;
  height?: string;
  duration?: number;
  className?: string;
  stickyClassName?: string;
  children: React.ReactNode;
};

function isDebugEnabled() {
  if (MOTION_DEBUG) {
    return true;
  }

  if (typeof window === "undefined") {
    return false;
  }

  const params = new URLSearchParams(window.location.search);
  return params.get("debugSections") === "1" || window.localStorage.getItem("portfolio:debug-sections") === "1";
}

export function ScrollSection({
  id,
  height = "200vh",
  duration,
  className = "",
  stickyClassName = "",
  children,
}: ScrollSectionProps) {
  const { scrollY, viewportHeight } = useScrollSystem();
  const sectionRef = useRef<HTMLElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const scrollYProgress = useMotionValue(0);
  const sceneProgress = useMotionValue(0);

  const debugEnabled = useMemo(() => isDebugEnabled(), []);
  const previousBucketRef = useRef(-1);
  const [debugProgress, setDebugProgress] = useState(0);
  const [resolvedHeight, setResolvedHeight] = useState(height);
  const debugBarOpacity = useMotionValue(0);

  useEffect(() => {
    if (!duration || !sectionRef.current || !stickyRef.current || !innerRef.current) {
      return;
    }

    const section = sectionRef.current;
    const sticky = stickyRef.current;
    const inner = innerRef.current;

    const updateMeasurements = () => {
      const viewportHeight = window.innerHeight;
      const baseHeight = duration * viewportHeight;
      const stickyHeight = sticky.offsetHeight;
      const contentHeight = inner.scrollHeight;
      const nextHeight = `${Math.max(baseHeight, contentHeight, stickyHeight)}px`;

      setResolvedHeight(nextHeight);

      if (debugEnabled) {
        console.debug(
          `[scroll-section:${id}] sceneHeight=${nextHeight} stickyHeight=${stickyHeight}px contentHeight=${contentHeight}px`,
        );
      }
    };

    updateMeasurements();

    const resizeObserver = new ResizeObserver(() => {
      window.requestAnimationFrame(updateMeasurements);
    });

    resizeObserver.observe(section);
    resizeObserver.observe(sticky);
    resizeObserver.observe(inner);
    window.addEventListener("resize", updateMeasurements);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateMeasurements);
    };
  }, [debugEnabled, duration, height, id]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const section = sectionRef.current;
    if (!section || viewportHeight <= 0) {
      scrollYProgress.set(0);
      sceneProgress.set(0);
      debugBarOpacity.set(0);
      return;
    }

    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const clampedProgress = getSceneProgress(latest, sectionTop, sectionHeight, viewportHeight);
    const clampedScene = remapSceneProgress(Math.min(clampedProgress, 0.98));

    scrollYProgress.set(clampedProgress);
    sceneProgress.set(clampedScene);
    debugBarOpacity.set(clampedProgress <= 0 || clampedProgress >= 1 ? 0 : 1);
  });

  useEffect(() => {
    if (!debugEnabled) {
      return;
    }

    document.body.classList.add("show-section-bounds");
    console.debug(`[scroll-section:${id}] start`);
    console.debug(`[scroll-section:${id}] height=${resolvedHeight}`);

    return () => {
      console.debug(`[scroll-section:${id}] end`);
      document.body.classList.remove("show-section-bounds");
    };
  }, [debugEnabled, id, resolvedHeight]);

  useEffect(() => {
    if (!sectionRef.current) {
      return;
    }

    const section = sectionRef.current;
    let wasIntersecting = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !wasIntersecting) {
          wasIntersecting = true;
          window.dispatchEvent(new CustomEvent("portfolio:scene-enter", { detail: { id } }));
        } else if (!entry.isIntersecting) {
          wasIntersecting = false;
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
    };
  }, [id]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!debugEnabled) {
      return;
    }

    const bucket = Math.floor(latest * 20);
    if (bucket !== previousBucketRef.current) {
      previousBucketRef.current = bucket;
      console.debug(`[scroll-section:${id}] progress=${latest.toFixed(3)}`);
    }

    setDebugProgress(latest);
  });

  const value = useMemo(
    () => ({
      id,
      sectionRef,
      stickyRef,
      innerRef,
      scrollYProgress,
      sceneProgress,
      debugEnabled,
    }),
    [debugEnabled, id, sceneProgress, scrollYProgress],
  );

  return (
    <section
      ref={sectionRef}
      className={`scene scroll-section ${className}`.trim()}
      style={{ "--section-height": resolvedHeight } as CSSProperties}
      data-scroll-section={id}
    >
      <ScrollSectionContext.Provider value={value}>
        <div ref={stickyRef} className={`scene-sticky scroll-section-sticky ${stickyClassName}`.trim()}>
          {debugEnabled ? (
            <>
              <div className="scroll-section-debug" aria-hidden>
                <span className="scroll-section-debug-label">{id}</span>
                <span className="scroll-section-debug-progress">{debugProgress.toFixed(2)}</span>
              </div>
              <motion.div className="scroll-section-debug-bar" style={{ opacity: debugBarOpacity }} aria-hidden>
                <span style={{ transform: `scaleX(${debugProgress})` }} />
              </motion.div>
            </>
          ) : null}
          <div ref={innerRef} className="scene-inner">
            {children}
          </div>
        </div>
      </ScrollSectionContext.Provider>
    </section>
  );
}

export function useScrollSection() {
  const context = useContext(ScrollSectionContext);

  if (!context) {
    throw new Error("useScrollSection must be used within ScrollSection");
  }

  return context;
}
