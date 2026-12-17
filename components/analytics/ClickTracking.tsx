"use client";

import { track } from "@vercel/analytics";
import { useEffect } from "react";
import { site } from "@/content/site";

/**
 * Sends Vercel Analytics events for the two walk-in actions, wherever the
 * link sits (header, hero, Find us, bottom bar): directions_click for the
 * Google Maps directions link and call_click for the phone link.
 */
export function ClickTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      const href = link.getAttribute("href") ?? "";
      const props = {
        page: window.location.pathname,
        place: placeOf(link),
      };
      if (href === site.directionsUrl) track("directions_click", props);
      else if (href === site.phone.tel) track("call_click", props);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}

/** Which part of the page the link sits in, for the event's props. */
function placeOf(el: Element): string {
  if (el.closest("header")) return "header";
  if (el.closest("footer")) return "footer";
  return (
    el.closest("[data-track-place]")?.getAttribute("data-track-place") ?? "page"
  );
}
