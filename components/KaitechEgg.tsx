"use client";

import { track } from "@vercel/analytics";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

const WORD = "kaitech";
const TAPS = 7;
/** Taps further apart than this start the count again. */
const TAP_GAP_MS = 1500;

/**
 * KaiTech's easter egg. Nothing on the page points to it.
 * - Type "kaitech" anywhere (outside a text field), or
 * - tap the lotus in the hero arch seven times.
 * The lotus redraws itself once (skipped with reduced motion) and a small
 * card opens with KaiTech's credit. Developers get a note in the console.
 */
export function KaitechEgg() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const viaKey = useRef(false);

  useEffect(() => {
    console.info(
      `%cShakti Veg. Restaurant%c\n${site.credit.label} · ${site.credit.url}\nType "${WORD}" on the page.`,
      "font: italic 500 18px serif; color: #e8c877",
      "color: inherit",
    );

    let typed = "";
    let taps = 0;
    let lastTap = 0;

    const reveal = (how: "keys" | "taps") => {
      viaKey.current = how === "keys";
      const root = document.documentElement;
      root.classList.remove("kaitech");
      void root.offsetWidth; // restart the redraw if it is found again
      root.classList.add("kaitech");
      setOpen(true);
      track("kaitech_egg", { how });
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1) return;
      const t = e.target as HTMLElement | null;
      if (t?.closest("input, textarea, select, [contenteditable]")) return;
      typed = (typed + e.key.toLowerCase()).slice(-WORD.length);
      if (typed === WORD) {
        typed = "";
        reveal("keys");
      }
    };

    const onClick = (e: MouseEvent) => {
      const t = e.target as Element | null;
      if (!t?.closest("[data-kaitech-egg]")) return;
      const now = Date.now();
      taps = now - lastTap > TAP_GAP_MS ? 1 : taps + 1;
      lastTap = now;
      if (taps >= TAPS) {
        taps = 0;
        reveal("taps");
      }
    };

    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    if (viaKey.current) closeRef.current?.focus();
    const onEsc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [open]);

  if (!open) return null;

  return (
    <aside
      aria-label="Website credit"
      className="kaitech-card fixed bottom-[92px] left-4 z-50 w-[min(20rem,calc(100vw-2rem))] rounded-[4px] border border-gold bg-page p-5 md:bottom-6 md:left-6 print:hidden"
    >
      <p className="font-display-italic text-3xl leading-tight text-gold-text italic">
        {site.credit.label}
      </p>
      <p className="mt-2 text-ink-soft">Made for Shakti, on Howell Road.</p>
      <div className="mt-4 flex items-center justify-between gap-4">
        <a
          href={site.credit.url}
          target="_blank"
          rel="noopener"
          className="font-semibold text-gold-text underline decoration-gold/50 underline-offset-4 hover:text-gold-hover"
        >
          {site.credit.url.replace(/^https?:\/\//, "")}
        </a>
        <button
          ref={closeRef}
          type="button"
          onClick={() => setOpen(false)}
          className="text-ink-quiet hover:text-ink"
        >
          Close
        </button>
      </div>
    </aside>
  );
}
