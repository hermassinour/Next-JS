"use client";

import { useScrollSystemContext } from "@/providers/scroll-system-provider";

export function useScrollSystem() {
  return useScrollSystemContext();
}
