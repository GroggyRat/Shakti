"use client";

import { getStatus, type FijiNow } from "@/lib/hours";
import { useFijiNow } from "@/lib/useFijiNow";

export function StatusBadge({ initial }: { initial: FijiNow }) {
  const now = useFijiNow(initial) ?? initial;
  const { open, badge } = getStatus(now);

  return (
    <p
      className={`inline-flex min-h-9 items-center gap-2.5 rounded-full border px-3.5 py-1 text-[0.95rem] font-semibold text-ink ${
        open ? "border-open" : "border-closed"
      }`}
    >
      <span
        aria-hidden="true"
        className={`size-2 rounded-full ${open ? "bg-open" : "bg-closed"}`}
      />
      {badge}
    </p>
  );
}

/** Same footprint as the badge, shown in the static shell. */
export function StatusBadgePlaceholder() {
  return <p aria-hidden="true" className="min-h-9" />;
}
