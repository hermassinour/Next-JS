"use client";

import { useCursorSystemContext } from "@/providers/cursor-system-provider";

export function useCursorSystem() {
  return useCursorSystemContext();
}
