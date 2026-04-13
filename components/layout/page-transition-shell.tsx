"use client";

import { LayoutGroup, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { usePerformanceMode } from "@/hooks/use-performance-mode";
import { useCursorSystem } from "@/hooks/use-cursor-system";
import { useScrollSystem } from "@/hooks/use-scroll-system";
import { usePrefersReducedMotion } from "@/motion/use-prefers-reduced-motion";

type TransitionPhase = "idle" | "exiting" | "entering";

export function PageTransitionShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reducedMotion = usePrefersReducedMotion();
  const { isLightMode } = usePerformanceMode();
  const { setLoading } = useCursorSystem();
  const { isMobile, lenis } = useScrollSystem();
  const previousPathRef = useRef(pathname);
  const unlockTimeoutRef = useRef<number | null>(null);
  const [phase, setPhase] = useState<TransitionPhase>("idle");
  const [scrollLocked, setScrollLocked] = useState(false);

  useEffect(() => {
    if (reducedMotion || isMobile) {
      return;
    }

    const handleRouteStart = () => {
      setPhase("exiting");
      setScrollLocked(true);
      setLoading(true);
      lenis?.stop();
      document.body.style.overflow = "hidden";
      document.documentElement.style.setProperty("--route-transition-active", "1");
    };

    window.addEventListener("portfolio:route-start", handleRouteStart);

    return () => {
      window.removeEventListener("portfolio:route-start", handleRouteStart);
    };
  }, [isMobile, lenis, reducedMotion, setLoading]);

  useEffect(() => {
    if (reducedMotion || isMobile) {
      previousPathRef.current = pathname;
      return;
    }

    if (previousPathRef.current === pathname) {
      return;
    }

    previousPathRef.current = pathname;
    window.scrollTo({ top: 0, behavior: "auto" });
    lenis?.scrollTo(0, { immediate: true });
    const enterFrame = window.requestAnimationFrame(() => {
      setPhase("entering");
    });

    if (unlockTimeoutRef.current) {
      window.clearTimeout(unlockTimeoutRef.current);
    }

    unlockTimeoutRef.current = window.setTimeout(() => {
      setPhase("idle");
      setScrollLocked(false);
      setLoading(false);
      lenis?.start();
      document.body.style.overflow = "";
      document.documentElement.style.setProperty("--route-transition-active", "0");
      window.dispatchEvent(new CustomEvent("portfolio:route-complete"));
      unlockTimeoutRef.current = null;
    }, isLightMode ? 420 : 560);

    return () => {
      window.cancelAnimationFrame(enterFrame);
      if (unlockTimeoutRef.current) {
        window.clearTimeout(unlockTimeoutRef.current);
      }
    };
  }, [isLightMode, isMobile, lenis, pathname, reducedMotion, setLoading]);

  useEffect(() => {
    return () => {
      if (unlockTimeoutRef.current) {
        window.clearTimeout(unlockTimeoutRef.current);
      }
      setLoading(false);
      document.body.style.overflow = "";
      document.documentElement.style.setProperty("--route-transition-active", "0");
      lenis?.start();
    };
  }, [lenis, setLoading]);

  if (reducedMotion || isMobile) {
    return <>{children}</>;
  }

  return (
    <LayoutGroup>
      <>
        <motion.div
          className="page-transition-overlay"
          aria-hidden
          initial={false}
          animate={{ opacity: phase === "idle" ? 0 : phase === "exiting" ? 0.76 : 0.16 }}
          transition={{ duration: phase === "exiting" ? 0.34 : 0.68, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.div
          key={pathname}
          initial={false}
          animate={{
            opacity: phase === "exiting" ? 0.18 : 1,
            y: phase === "exiting" ? 14 : phase === "entering" ? 6 : 0,
            scale: phase === "exiting" ? 0.992 : phase === "entering" ? 1.002 : 1,
          }}
          transition={{
            duration: phase === "exiting" ? 0.22 : isLightMode ? 0.28 : 0.44,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ pointerEvents: scrollLocked ? "none" : "auto" }}
        >
          {children}
        </motion.div>
      </>
    </LayoutGroup>
  );
}
