"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Scroll reveals for elements marked `data-reveal` (see globals.css).
 * Elements already on screen when the page first loads are shown at once,
 * so nothing that has been painted disappears. Without JS, or with reduced
 * motion, everything simply shows.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    const els = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-shown])"),
    );
    const show = (el: Element) => el.setAttribute("data-shown", "");

    if (!root.classList.contains("reveal")) {
      // First load: keep what's already visible, then turn reveals on
      for (const el of els) {
        if (el.getBoundingClientRect().top < window.innerHeight) show(el);
      }
      root.classList.add("reveal");
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            show(e.target);
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const el of els) if (!el.hasAttribute("data-shown")) io.observe(el);
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
