"use client";

import { useEffect, useRef, useState } from "react";

type Link = { id: string; name: string };

/**
 * Sticky category links for /menu. The section being read shows in gold,
 * and on phones the row scrolls so that link stays in view.
 */
export function MenuNav({ links }: { links: Link[] }) {
  const [active, setActive] = useState<string | null>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);

    // A section counts as "being read" once its top passes the sticky bar.
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-64px 0px -55% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [links]);

  useEffect(() => {
    if (!active || !listRef.current) return;
    const link = listRef.current.querySelector<HTMLElement>(
      `[data-id="${active}"]`,
    );
    if (!link) return;
    const list = listRef.current;
    const left = link.offsetLeft - list.offsetLeft - 24;
    list.scrollTo({
      left,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }, [active]);

  return (
    <ul
      ref={listRef}
      className="-mx-6 flex [scrollbar-width:none] gap-6 overflow-x-auto px-6 md:gap-7 [&::-webkit-scrollbar]:hidden"
    >
      {links.map((c) => {
        const current = c.id === active;
        return (
          <li key={c.id} className="shrink-0">
            <a
              href={`#${c.id}`}
              data-id={c.id}
              aria-current={current ? "location" : undefined}
              className={`inline-flex min-h-12 items-center border-b-2 text-[0.95rem] font-semibold whitespace-nowrap transition-colors hover:text-gold-hover ${
                current
                  ? "border-gold text-gold-text"
                  : "border-transparent text-ink-soft"
              }`}
            >
              {c.name}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
