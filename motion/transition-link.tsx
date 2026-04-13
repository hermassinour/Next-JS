"use client";

import Link, { type LinkProps } from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { forwardRef } from "react";
import { usePerformanceMode } from "@/hooks/use-performance-mode";

type TransitionLinkProps = LinkProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    transitionDelay?: number;
  };

export const TransitionLink = forwardRef<HTMLAnchorElement, TransitionLinkProps>(function TransitionLink(
  { href, onClick, onPointerEnter, onFocus, transitionDelay = 240, target, rel, ...props },
  ref,
) {
  const router = useRouter();
  const pathname = usePathname();
  const { isLightMode, prefersReducedMotion } = usePerformanceMode();
  const hrefValue = typeof href === "string" ? href : href.pathname ?? "";
  const isInternalRoute = typeof hrefValue === "string" && hrefValue.startsWith("/");

  if (!isInternalRoute) {
    return <Link ref={ref} href={href} onClick={onClick} target={target} rel={rel} {...props} />;
  }

  return (
    <Link
      ref={ref}
      href={href}
      target={target}
      rel={rel}
      onPointerEnter={(event) => {
        onPointerEnter?.(event);
        router.prefetch(hrefValue);
      }}
      onFocus={(event) => {
        onFocus?.(event);
        router.prefetch(hrefValue);
      }}
      onClick={(event) => {
        onClick?.(event);

        if (
          event.defaultPrevented ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          target === "_blank"
        ) {
          return;
        }

        event.preventDefault();

        if (hrefValue === pathname) {
          window.scrollTo({ top: 0, behavior: prefersReducedMotion || isLightMode ? "auto" : "smooth" });
          return;
        }

        window.dispatchEvent(
          new CustomEvent("portfolio:route-start", {
            detail: { href: hrefValue, delay: transitionDelay },
          }),
        );

        window.setTimeout(() => {
          window.scrollTo({ top: 0, behavior: "auto" });
          router.push(typeof href === "string" ? href : hrefValue);
        }, prefersReducedMotion || isLightMode ? 0 : transitionDelay);
      }}
      {...props}
    />
  );
});
