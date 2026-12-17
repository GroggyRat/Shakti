"use client";

import { getStatus, type FijiNow } from "@/lib/hours";
import { useFijiNow } from "@/lib/useFijiNow";

export function NowLine({ initial }: { initial: FijiNow }) {
  const now = useFijiNow(initial) ?? initial;
  const { nowLine } = getStatus(now);
  if (!nowLine) return null;
  return <p className="text-lg font-semibold text-gold-text">{nowLine}</p>;
}
