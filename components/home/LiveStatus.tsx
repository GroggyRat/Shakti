import { fijiNowAtRequest } from "@/lib/fijiNowAtRequest";
import { LiveEmblemClient } from "./LiveEmblem";
import { NowLine } from "./NowLine";
import { StatusBadge } from "./StatusBadge";

export async function LiveBadge() {
  return <StatusBadge initial={await fijiNowAtRequest()} />;
}

export async function LiveNowLine() {
  return <NowLine initial={await fijiNowAtRequest()} />;
}

export async function LiveEmblem() {
  return <LiveEmblemClient initial={await fijiNowAtRequest()} />;
}
