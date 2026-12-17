"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { HeroEmblem } from "@/components/home/HeroEmblem";
import { can3d } from "./can3d";

/** Load anyway after this long, for visitors who don't touch the page. */
const START_AFTER_MS = 5000;

const ChilliCanvas = dynamic(() => import("./ChilliCanvas"), { ssr: false });

/**
 * The hero arch's content. The flat SVG chilli renders first (and stays
 * for devices that skip 3D). On capable devices the 3D chilli loads once
 * the page is idle and replaces it after its first frame.
 */
export function HeroArt() {
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!can3d()) return;

    // Wait for the page to go idle, then for the first sign of a person
    // (pointer, touch, scroll, key) or a few seconds, whichever comes
    // first. Keeps the 3D work off the page's first seconds on slow phones.
    const events = ["pointermove", "touchstart", "scroll", "keydown"];
    let timer = 0;
    let idle = 0;
    const start = () => {
      cleanup();
      setLoad(true);
    };
    const cleanup = () => {
      events.forEach((e) => window.removeEventListener(e, start));
      window.clearTimeout(timer);
      if (idle && "cancelIdleCallback" in window)
        window.cancelIdleCallback(idle);
    };
    const armed = () => {
      events.forEach((e) =>
        window.addEventListener(e, start, { once: true, passive: true }),
      );
      timer = window.setTimeout(start, START_AFTER_MS);
    };

    if (typeof window.requestIdleCallback === "function") {
      idle = window.requestIdleCallback(armed, { timeout: 4000 });
    } else {
      timer = window.setTimeout(armed, 1500);
    }
    return cleanup;
  }, []);

  return (
    <div className="relative h-full w-full">
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          ready ? "opacity-0" : "opacity-100"
        }`}
      >
        <HeroEmblem />
      </div>
      {load && (
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            ready ? "opacity-100" : "opacity-0"
          }`}
        >
          <ChilliCanvas onReady={() => setReady(true)} />
        </div>
      )}
    </div>
  );
}
