"use client";

import { useEffect, useState } from "react";
import { getFijiNow, type FijiNow } from "./hours";

/**
 * Fiji time for client components. Starts from the value the server
 * rendered (or null in a static fallback), then re-checks every 60 s.
 */
export function useFijiNow(initial: FijiNow | null): FijiNow | null {
  const [now, setNow] = useState<FijiNow | null>(initial);

  useEffect(() => {
    const tick = () => setNow(getFijiNow());
    const first = window.setTimeout(tick, initial ? 60_000 : 0);
    const every = window.setInterval(tick, 60_000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(every);
    };
  }, [initial]);

  return now;
}
