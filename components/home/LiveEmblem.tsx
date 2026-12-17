"use client";

import { getStatus, type FijiNow } from "@/lib/hours";
import { useFijiNow } from "@/lib/useFijiNow";
import { HeroEmblem } from "./HeroEmblem";

/** The hero lotus, lit or dimmed by Fiji time, re-checked every minute. */
export function LiveEmblemClient({ initial }: { initial: FijiNow }) {
  const now = useFijiNow(initial) ?? initial;
  const { open, sign } = getStatus(now);
  return <HeroEmblem sign={{ open, ...sign }} />;
}
