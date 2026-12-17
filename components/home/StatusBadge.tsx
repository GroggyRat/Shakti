"use client";

import { getStatus, type FijiNow } from "@/lib/hours";
import { useFijiNow } from "@/lib/useFijiNow";

export function StatusBadge({ initial }: { initial: FijiNow }) {
  const now = useFijiNow(initial) ?? initial;
  const { open, badge } = getStatus(now);

  // "Open now" / "Closed now" leads in the badge colour; the rest is quiet.
  const cut = badge.indexOf(", ");
  const lead = cut === -1 ? badge : badge.slice(0, cut);
  const rest = cut === -1 ? "" : badge.slice(cut);

  return (
    <p className="flex min-h-9 items-baseline font-display-italic text-[1.55rem] leading-tight italic md:text-[1.75rem]">
      <span>
        <span className={open ? "text-open" : "text-closed"}>{lead}</span>
        <span className="text-ink-soft">{rest}</span>
      </span>
    </p>
  );
}

/** Same footprint as the badge, shown in the static shell. */
export function StatusBadgePlaceholder() {
  return <p aria-hidden="true" className="min-h-9" />;
}
