"use client";

import { useEffect, useRef, useState } from "react";

function parseValue(rawValue: string) {
  const numeric = Number.parseInt(rawValue.replace(/[^\d]/g, ""), 10);
  return {
    number: Number.isNaN(numeric) ? 0 : numeric,
    prefix: rawValue.match(/^[^\d]+/)?.[0] ?? "",
    suffix: rawValue.match(/[^\d]+$/)?.[0] ?? "",
  };
}

export function ImpactCounter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    const parsed = parseValue(value);
    if (!parsed.number) {
      setDisplay(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          const start = performance.now();
          const duration = 1200;

          const update = (timestamp: number) => {
            const progress = Math.min((timestamp - start) / duration, 1);
            const current = Math.round(parsed.number * progress);
            setDisplay(`${parsed.prefix}${current}${parsed.suffix}`);

            if (progress < 1) {
              window.requestAnimationFrame(update);
            }
          };

          window.requestAnimationFrame(update);
          observer.disconnect();
        });
      },
      { threshold: 0.4 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [value]);

  return <span ref={ref}>{display}</span>;
}

