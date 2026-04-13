"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { usePerformanceMode } from "@/hooks/use-performance-mode";
import { useScrollSystem } from "@/hooks/use-scroll-system";
import { getCursorStateFromElement, lerp, type PremiumCursorState } from "@/motion/cursor-engine";

const MOTION_DEBUG = false;

export type CursorState = PremiumCursorState | "loading" | "hero-focus" | "hover-link" | "hover-button" | "hover-card";

type CursorPoint = {
  x: number;
  y: number;
  visible: boolean;
};

type CursorSystemContextValue = {
  rawPointerRef: React.MutableRefObject<CursorPoint>;
  smoothPointerRef: React.MutableRefObject<CursorPoint>;
  state: CursorState;
  routeTransitionActive: boolean;
  documentProgressRef: React.MutableRefObject<number>;
  setStateFromElement: (element: HTMLElement | null) => void;
  setLoading: (value: boolean) => void;
};

const CursorSystemContext = createContext<CursorSystemContextValue | null>(null);

export function CursorSystemProvider({ children }: { children: React.ReactNode }) {
  const { documentProgress, isMobile } = useScrollSystem();
  const { allowPremiumCursor } = usePerformanceMode();
  const rawPointerRef = useRef<CursorPoint>({ x: 0, y: 0, visible: false });
  const smoothPointerRef = useRef<CursorPoint>({ x: 0, y: 0, visible: false });
  const documentProgressRef = useRef(0);
  const [state, setState] = useState<CursorState>("hidden");
  const [routeTransitionActive, setRouteTransitionActive] = useState(false);
  const stateRef = useRef<CursorState>("hidden");
  const routeTransitionActiveRef = useRef(false);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    routeTransitionActiveRef.current = routeTransitionActive;
  }, [routeTransitionActive]);

  useEffect(() => {
    documentProgressRef.current = documentProgress.get();

    const unsubscribe = documentProgress.on("change", (value) => {
      documentProgressRef.current = value;
    });

    return () => {
      unsubscribe();
    };
  }, [documentProgress]);

  useEffect(() => {
    if (isMobile || !allowPremiumCursor) {
      setState("hidden");
      return;
    }

    let rafId = 0;

    if (window.matchMedia("(pointer: fine)").matches && !rawPointerRef.current.visible) {
      const initialX = window.innerWidth * 0.5;
      const initialY = window.innerHeight * 0.5;
      rawPointerRef.current = { x: initialX, y: initialY, visible: true };
      smoothPointerRef.current = { x: initialX, y: initialY, visible: true };

      if (!routeTransitionActiveRef.current) {
        window.requestAnimationFrame(() => {
          setState("idle");
        });
      }
    }

    const handlePointerMove = (event: PointerEvent) => {
      rawPointerRef.current.x = event.clientX;
      rawPointerRef.current.y = event.clientY;
      rawPointerRef.current.visible = true;
      smoothPointerRef.current.x = event.clientX;
      smoothPointerRef.current.y = event.clientY;
      smoothPointerRef.current.visible = true;

      if (!routeTransitionActiveRef.current) {
        setState((current) => (current === "hidden" ? "idle" : current));
      }
    };

    const handlePointerLeave = () => {
      rawPointerRef.current.visible = false;
      smoothPointerRef.current.visible = false;

      if (!routeTransitionActiveRef.current) {
        setState("hidden");
      }
    };

    const updateCursorState = (nextState: CursorState) => {
      if (stateRef.current !== nextState) {
        setState(nextState);
      }
    };

    const handlePointerOver = (event: Event) => {
      if (routeTransitionActiveRef.current) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const interactiveTarget = target?.closest("a, button, summary, [data-cursor]") as HTMLElement | null;
      const cursorVariant = interactiveTarget?.dataset.cursor;
      if (cursorVariant === "hero") {
        updateCursorState("hero-focus");
        return;
      }
      if (cursorVariant === "card") {
        updateCursorState("hover-card");
        return;
      }
      if (interactiveTarget?.tagName === "BUTTON" || interactiveTarget?.closest("button")) {
        updateCursorState("hover-button");
        return;
      }
      if (interactiveTarget?.tagName === "A" || interactiveTarget?.closest("a")) {
        updateCursorState("hover-link");
        return;
      }
      updateCursorState(getCursorStateFromElement(interactiveTarget));
    };

    const handleRouteStart = () => {
      setRouteTransitionActive(true);
      setState("loading");
    };

    const handleRouteComplete = () => {
      setRouteTransitionActive(false);
      setState(rawPointerRef.current.visible ? "idle" : "hidden");
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("pointerover", handlePointerOver);
    window.addEventListener("portfolio:route-start", handleRouteStart);
    window.addEventListener("portfolio:route-complete", handleRouteComplete);

    if (MOTION_DEBUG) {
      console.debug("[cursor-system] initialized");
    }

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("pointerover", handlePointerOver);
      window.removeEventListener("portfolio:route-start", handleRouteStart);
      window.removeEventListener("portfolio:route-complete", handleRouteComplete);
    };
  }, [allowPremiumCursor, isMobile]);

  const value = useMemo<CursorSystemContextValue>(
    () => ({
      rawPointerRef,
      smoothPointerRef,
      state,
      routeTransitionActive,
      documentProgressRef,
      setStateFromElement: (element) => {
        if (!routeTransitionActive) {
          const cursorVariant = element?.dataset.cursor;
          if (cursorVariant === "hero") {
            setState("hero-focus");
            return;
          }
          if (cursorVariant === "card") {
            setState("hover-card");
            return;
          }
          if (element?.tagName === "BUTTON" || element?.closest("button")) {
            setState("hover-button");
            return;
          }
          if (element?.tagName === "A" || element?.closest("a")) {
            setState("hover-link");
            return;
          }
          setState(getCursorStateFromElement(element));
        }
      },
      setLoading: (value) => {
        setRouteTransitionActive(value);
        setState(value ? "loading" : rawPointerRef.current.visible ? "idle" : "hidden");
      },
    }),
    [routeTransitionActive, state],
  );

  return <CursorSystemContext.Provider value={value}>{children}</CursorSystemContext.Provider>;
}

export function useCursorSystemContext() {
  const context = useContext(CursorSystemContext);

  if (!context) {
    throw new Error("useCursorSystem must be used within CursorSystemProvider");
  }

  return context;
}
