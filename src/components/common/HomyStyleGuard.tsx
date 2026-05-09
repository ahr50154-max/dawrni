"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const HOMY_STYLE_MARKERS = [
  "/assets/css/bootstrap.min.css",
  "/assets/fonts/bootstrap-icons-1.11.1/font/bootstrap-icons.min.css",
  "/assets/fonts/font-awesome-6.4.2/css/all.css",
  "/assets/css/nice-select.css",
  "/assets/css/custom-animation.css",
  "/assets/css/style.css",
  "/assets/css/responsive.css",
];

function isHomyHomePath(pathname: string | null) {
  const normalizedPath = pathname ?? "";
  return normalizedPath === "/" || /^\/(de|en)\/?$/.test(normalizedPath);
}

// HomyStyleGuard lives in the root layout and is never unmounted during
// locale switches, so it's the only reliable place to manage data-homy-home.
// Page-level effects (HomyHomePage) unmount/remount on navigation and create
// race conditions where cleanup removes the attribute after the new instance sets it.
export function HomyStyleGuard() {
  const pathname = usePathname();

  useEffect(() => {
    if (isHomyHomePath(pathname)) {
      document.body.setAttribute("data-homy-home", "true");
      return;
    }

    // Navigating away from home — remove the body flag and all Homy stylesheets.
    document.body.removeAttribute("data-homy-home");

    document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]').forEach((link) => {
      const href = link.getAttribute("href") ?? "";
      const isHomyStylesheet =
        link.dataset.homyStylesheet === "true" ||
        link.getAttribute("precedence")?.startsWith("homy-") ||
        link.getAttribute("data-precedence")?.startsWith("homy-") ||
        HOMY_STYLE_MARKERS.some((marker) => href.includes(marker));

      if (isHomyStylesheet) {
        link.remove();
      }
    });
  }, [pathname]);

  return null;
}
