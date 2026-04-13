"use client";

import { useEffect } from "react";

const STATIC_FAVICON = "/favicon-static.svg";

export function FaviconController() {
  useEffect(() => {
    const svgLink = document.getElementById("site-favicon-svg") as HTMLLinkElement | null;

    if (!svgLink) {
      return;
    }

    svgLink.href = STATIC_FAVICON;
  }, []);

  return null;
}
