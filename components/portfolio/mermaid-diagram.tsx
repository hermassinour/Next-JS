"use client";

import mermaid from "mermaid";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";

let initialized = false;

export function MermaidDiagram({ chart }: { chart: string }) {
  const pathname = usePathname();
  const id = useId().replace(/:/g, "-");
  const [svg, setSvg] = useState("");

  useEffect(() => {
    let cancelled = false;

    if (!initialized) {
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: "loose",
        theme: "base",
        themeVariables: {
          primaryColor: "#0f1319",
          primaryTextColor: "#f3efe8",
          primaryBorderColor: "#7df9d0",
          lineColor: "#7df9d0",
          secondaryColor: "#101720",
          tertiaryColor: "#0b1017",
          mainBkg: "#0f1319",
          nodeBorder: "#7df9d0",
          clusterBkg: "#0b1017",
          clusterBorder: "#22313d",
          fontFamily: "var(--font-body)",
        },
      });
      initialized = true;
    }

    setSvg("");

    const renderChart = () => {
      mermaid
        .render(`mermaid-${id}`, chart)
        .then((result) => {
          if (!cancelled) {
            setSvg(result.svg);
          }
        })
        .catch(() => {
          if (!cancelled) {
            setSvg("");
          }
        });
    };

    const frame = window.requestAnimationFrame(() => {
      renderChart();
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
    };
  }, [chart, id, pathname]);

  if (!svg) {
    return (
      <pre className="overflow-x-auto rounded-[1.5rem] border border-white/8 bg-[#091018] p-4 text-xs leading-7 text-accent sm:p-5">
        {chart}
      </pre>
    );
  }

  return <div className="mermaid-shell" dangerouslySetInnerHTML={{ __html: svg }} />;
}
