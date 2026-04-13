"use client";

import { usePerformanceModeContext } from "@/providers/performance-mode-provider";

export function usePerformanceMode() {
  return usePerformanceModeContext();
}
