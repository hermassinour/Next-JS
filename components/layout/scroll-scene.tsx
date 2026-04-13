"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useMotionValueEvent } from "framer-motion";
import { useScrollSystem } from "@/hooks/use-scroll-system";
import { getSceneProgress } from "@/utils/motion/get-scene-progress";
import { lerp, remapSceneProgress } from "@/motion/scroll-engine";

const MOTION_DEBUG = false;

type ScrollSceneChildrenArgs = {
  progress: number;
};

type ScrollSceneProps = {
  id: string;
  durationVH: number;
  className?: string;
  stickyClassName?: string;
  contentClassName?: string;
  anticipationStart?: number;
  anticipationEnd?: number;
  children: ReactNode | ((args: ScrollSceneChildrenArgs) => ReactNode);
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

export function ScrollScene({
  id,
  durationVH,
  className = "",
  stickyClassName = "",
  contentClassName = "",
  anticipationStart = 0.05,
  anticipationEnd = 0.95,
  children,
}: ScrollSceneProps) {
  const { scrollY, viewportHeight } = useScrollSystem();
  const sectionRef = useRef<HTMLElement | null>(null);
  const heightRef = useRef<HTMLDivElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef(0);
  const [progress, setProgress] = useState(0);
  const [resolvedHeight, setResolvedHeight] = useState("100vh");
  const debugEnabled = useMemo(() => isDebugEnabled(), []);

  useEffect(() => {
    const updateHeight = () => {
      const viewport = window.innerHeight;
      const contentHeight = contentRef.current?.scrollHeight ?? viewport;
      const nextHeight = Math.max((durationVH / 100) * viewport, contentHeight, viewport);
      setResolvedHeight(`${nextHeight}px`);

      if (debugEnabled) {
        console.debug(
          `[scroll-scene:${id}] sceneHeight=${nextHeight}px stickyHeight=${stickyRef.current?.offsetHeight ?? 0}px contentHeight=${contentHeight}px`,
        );
      }
    };

    updateHeight();

    const observer = new ResizeObserver(() => {
      window.requestAnimationFrame(updateHeight);
    });

    if (heightRef.current) {
      observer.observe(heightRef.current);
    }
    if (stickyRef.current) {
      observer.observe(stickyRef.current);
    }
    if (contentRef.current) {
      observer.observe(contentRef.current);
    }

    window.addEventListener("resize", updateHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, [debugEnabled, durationVH, id]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const section = sectionRef.current;
    if (!section || viewportHeight <= 0) {
      setProgress(0);
      return;
    }

    const rawProgress = Math.min(0.999, getSceneProgress(latest, section.offsetTop, section.offsetHeight, viewportHeight));
    const nextProgress = remapSceneProgress(rawProgress, anticipationStart, anticipationEnd);
    const currentProgress = progressRef.current;
    const delta = nextProgress - currentProgress;
    const clampedTarget = currentProgress + Math.max(-0.14, Math.min(0.14, delta));
    const smoothedProgress = lerp(currentProgress, clampedTarget, 0.18);

    progressRef.current = smoothedProgress;
    setProgress(smoothedProgress);
  });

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
          return;
        }

        if (!entry.isIntersecting) {
          wasIntersecting = false;
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, [id]);

  const renderedChildren =
    typeof children === "function"
      ? children({ progress })
      : children;

  return (
    <section ref={sectionRef} className={`scene scroll-scene ${className}`.trim()} data-scroll-scene={id}>
      <div ref={heightRef} className="scene-height" style={{ minHeight: resolvedHeight } as CSSProperties}>
        <div ref={stickyRef} className={`scene-sticky ${stickyClassName}`.trim()}>
          {debugEnabled ? (
            <div className="scroll-section-debug" aria-hidden>
              <span className="scroll-section-debug-label">{id}</span>
              <span className="scroll-section-debug-progress">{progress.toFixed(2)}</span>
            </div>
          ) : null}
          <div ref={contentRef} className={`scene-content ${contentClassName}`.trim()}>
            {renderedChildren}
          </div>
        </div>
      </div>
    </section>
  );
}
