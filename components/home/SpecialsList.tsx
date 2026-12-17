"use client";

import { formatPrice, specials } from "@/content/menu";
import type { FijiNow } from "@/lib/hours";
import { useFijiNow } from "@/lib/useFijiNow";

const DAY = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

// Tuesday first, Sunday last
const ordered = [...specials].sort(
  (a, b) => ((a.day + 6) % 7) - ((b.day + 6) % 7),
);

// Fill the first column, then the second, so days read in order.
const rows = Math.ceil(ordered.length / 2);

export function SpecialsList({ initial }: { initial: FijiNow | null }) {
  const now = useFijiNow(initial);
  const today = now?.weekday;

  return (
    <ul
      className="grid gap-x-16 border-t border-gold/30 md:grid-flow-col md:border-t-0"
      style={{ gridTemplateRows: `repeat(${rows}, auto)` }}
    >
      {ordered.map((s, i) => (
        <li
          key={s.name}
          className={`flex items-baseline gap-4 border-b border-gold/30 py-4 md:first:border-t ${
            i === rows ? "md:border-t" : ""
          }`}
        >
          <span className="w-20 shrink-0 font-bold text-ink sm:w-24">
            {DAY[s.day]}
            {s.day === today && (
              <span className="mt-1 block w-fit rounded-btn border border-gold px-1.5 text-[0.8rem] leading-5 font-semibold text-gold-text">
                Today
              </span>
            )}
          </span>
          <span className="flex-1">
            <span className="block text-ink">{s.name}</span>
            {s.includes && (
              <span className="block text-[0.95rem] text-ink-quiet">
                {s.includes}
              </span>
            )}
          </span>
          {s.price !== undefined && (
            <span className="font-semibold text-gold-text tabular-nums">
              {formatPrice(s.price)}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
