"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";

/** localStorage key. Not a cookie: it never leaves the visitor's browser. */
const KEY = "shakti-cookie-notice";

/**
 * A small first-visit notice. The site sets no cookies, so there is nothing
 * to accept or refuse: it says so, links to /privacy and stays closed once
 * dismissed. Rendered only after mount, so it never shifts the layout.
 */
export function CookieNotice() {
  const seenBefore = useSyncExternalStore(noSubscribe, readSeen, () => true);
  const [closed, setClosed] = useState(false);

  if (seenBefore || closed) return null;

  const close = () => {
    try {
      localStorage.setItem(KEY, "seen");
    } catch {}
    setClosed(true);
  };

  return (
    <aside
      aria-label="Cookie notice"
      className="fixed inset-x-4 bottom-[92px] z-30 mx-auto flex max-w-xl items-center gap-4 rounded-[4px] border border-gold/60 bg-page px-4 py-3 text-[0.95rem] text-ink-soft md:bottom-6 print:hidden"
    >
      <p className="flex-1">
        No cookies here. Visits are counted without them.{" "}
        <Link
          href="/privacy"
          className="whitespace-nowrap text-gold-text underline decoration-gold/50 underline-offset-4 hover:text-gold-hover"
        >
          Privacy
        </Link>
      </p>
      <button
        type="button"
        onClick={close}
        className="lift shrink-0 rounded-[4px] border border-gold px-4 py-1.5 font-semibold text-gold-text hover:bg-gold hover:text-page"
      >
        OK
      </button>
    </aside>
  );
}

const noSubscribe = () => () => {};

function readSeen() {
  try {
    return localStorage.getItem(KEY) !== null;
  } catch {
    // Storage blocked: skip the notice rather than show it on every page.
    return true;
  }
}
