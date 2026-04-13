"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

type PerformanceModeContextValue = {
  isLightMode: boolean;
  prefersReducedMotion: boolean;
  allowAmbientEffects: boolean;
  allowPremiumCursor: boolean;
  allowSmoothScroll: boolean;
};

const PerformanceModeContext = createContext<PerformanceModeContextValue | null>(null);

function getMotionPreference() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getAutomaticLightMode() {
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean; addEventListener?: (type: string, listener: () => void) => void; removeEventListener?: (type: string, listener: () => void) => void };
    deviceMemory?: number;
  };

  return Boolean(
    nav.connection?.saveData ||
      (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 4) ||
      (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4),
  );
}

export function PerformanceModeProvider({ children }: { children: React.ReactNode }) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isLightMode, setIsLightMode] = useState(false);

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const nav = navigator as Navigator & {
      connection?: { addEventListener?: (type: string, listener: () => void) => void; removeEventListener?: (type: string, listener: () => void) => void };
    };
    const connection = nav.connection;

    const updateMode = () => {
      const reduced = getMotionPreference();
      setPrefersReducedMotion(reduced);
      setIsLightMode(reduced || getAutomaticLightMode());
    };

    updateMode();
    reducedMotionQuery.addEventListener("change", updateMode);
    connection?.addEventListener?.("change", updateMode);
    window.addEventListener("resize", updateMode);

    return () => {
      reducedMotionQuery.removeEventListener("change", updateMode);
      connection?.removeEventListener?.("change", updateMode);
      window.removeEventListener("resize", updateMode);
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.performanceMode = isLightMode ? "light" : "full";

    return () => {
      delete document.documentElement.dataset.performanceMode;
    };
  }, [isLightMode]);

  const value = useMemo<PerformanceModeContextValue>(
    () => ({
      isLightMode,
      prefersReducedMotion,
      allowAmbientEffects: !isLightMode,
      allowPremiumCursor: !isLightMode && !prefersReducedMotion,
      allowSmoothScroll: !isLightMode && !prefersReducedMotion,
    }),
    [isLightMode, prefersReducedMotion],
  );

  return <PerformanceModeContext.Provider value={value}>{children}</PerformanceModeContext.Provider>;
}

export function usePerformanceModeContext() {
  const context = useContext(PerformanceModeContext);

  if (!context) {
    throw new Error("usePerformanceMode must be used within PerformanceModeProvider");
  }

  return context;
}
