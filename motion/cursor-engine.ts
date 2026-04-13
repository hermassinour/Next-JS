"use client";

export type PremiumCursorState = "idle" | "hoverInteractive" | "scrolling" | "click" | "hidden";

export function lerp(from: number, to: number, factor = 0.14) {
  return from + (to - from) * factor;
}

export function getCursorStateFromElement(element: HTMLElement | null): PremiumCursorState {
  if (!element) {
    return "idle";
  }

  if (element.tagName === "BUTTON" || element.closest("button")) {
    return "hoverInteractive";
  }
  if (element.tagName === "A" || element.closest("a") || element.closest("[data-cursor]")) {
    return "hoverInteractive";
  }

  return "idle";
}
