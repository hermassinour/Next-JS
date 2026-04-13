"use client";

import { useEffect, useRef, useState } from "react";
import { useScrollSystem } from "@/hooks/use-scroll-system";

type Ripple = {
  id: number;
  x: number;
  y: number;
  size: number;
};

const INTERACTIVE_SELECTOR = "a, button, summary, [data-touch-target]";

export function TouchFeedback() {
  const { isMobile } = useScrollSystem();
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const activeTargetRef = useRef<HTMLElement | null>(null);
  const rippleIdRef = useRef(0);

  useEffect(() => {
    if (!isMobile) {
      setRipples([]);
      return;
    }

    const cleanupActiveTarget = () => {
      if (activeTargetRef.current) {
        delete activeTargetRef.current.dataset.touchActive;
        activeTargetRef.current = null;
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse") {
        return;
      }

      const target = (event.target as HTMLElement | null)?.closest(INTERACTIVE_SELECTOR) as HTMLElement | null;
      if (!target) {
        cleanupActiveTarget();
        return;
      }

      cleanupActiveTarget();
      activeTargetRef.current = target;
      target.dataset.touchActive = "true";

      const rect = target.getBoundingClientRect();
      const size = Math.max(88, Math.min(Math.max(rect.width, rect.height) * 1.2, 180));
      const id = rippleIdRef.current++;

      setRipples((current) => [
        ...current,
        {
          id,
          x: event.clientX,
          y: event.clientY,
          size,
        },
      ]);

      window.setTimeout(() => {
        setRipples((current) => current.filter((ripple) => ripple.id !== id));
      }, 220);
    };

    const handlePointerUp = () => {
      cleanupActiveTarget();
    };

    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    window.addEventListener("pointercancel", handlePointerUp, { passive: true });

    return () => {
      cleanupActiveTarget();
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, [isMobile]);

  if (!isMobile) {
    return null;
  }

  return (
    <div className="touch-feedback-layer" aria-hidden>
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="touch-feedback-ripple"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: ripple.size,
            height: ripple.size,
          }}
        />
      ))}
    </div>
  );
}
