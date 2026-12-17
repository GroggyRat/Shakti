"use client";

import { getStatus, type FijiNow } from "@/lib/hours";
import { useFijiNow } from "@/lib/useFijiNow";

export function StatusBadge({ initial }: { initial: FijiNow }) {
  const now = useFijiNow(initial) ?? initial;
  const { open, badge } = getStatus(now);

  return (
    <p
      className={`flex min-h-9 items-center gap-2.5 text-base font-semibold ${
        open ? "text-open" : "text-closed"
      }`}
    >
      <span
        aria-hidden="true"
        className={`size-2 shrink-0 rounded-full ${
          open ? "bg-open" : "bg-closed"
        }`}
      />
      {badge}
    </p>
  );
}

/** Same footprint as the badge, shown in the static shell. */
export function StatusBadgePlaceholder() {
  return <p aria-hidden="true" className="min-h-9" />;
}
