"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/motion/use-prefers-reduced-motion";

type ScrollStore = {
  lenis: Lenis | null;
};

const ScrollContext = createContext<ScrollStore>({ lenis: null });

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reducedMotion = usePrefersReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);

  useEffect(() => {
    if (reducedMotion) {
      document.documentElement.style.setProperty("--scroll-progress", "0");
      document.documentElement.style.setProperty("--scroll-velocity", "0");
      document.documentElement.style.setProperty("--scroll-velocity-abs", "0");
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.05,
    });

    lenisRef.current = lenis;
    const frameId = window.requestAnimationFrame(() => {
      setLenisInstance(lenis);
    });

    const updateCSSVars = ({ progress, velocity }: { progress: number; velocity: number }) => {
      document.documentElement.style.setProperty("--scroll-progress", progress.toFixed(4));
      document.documentElement.style.setProperty("--scroll-velocity", velocity.toFixed(4));
      document.documentElement.style.setProperty("--scroll-velocity-abs", Math.min(Math.abs(velocity), 1.5).toFixed(4));
    };

    lenis.on("scroll", updateCSSVars);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };

    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.cancelAnimationFrame(rafId);
      lenis.off("scroll", updateCSSVars);
      lenis.destroy();
      lenisRef.current = null;
      window.requestAnimationFrame(() => {
        setLenisInstance(null);
      });
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    lenisRef.current?.scrollTo(0, { immediate: true });
  }, [pathname, reducedMotion]);

  return <ScrollContext.Provider value={{ lenis: lenisInstance }}>{children}</ScrollContext.Provider>;
}

export function useScrollController() {
  return useContext(ScrollContext);
}
