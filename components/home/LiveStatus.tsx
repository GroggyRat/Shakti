import { fijiNowAtRequest } from "@/lib/fijiNowAtRequest";
import { NowLine } from "./NowLine";
import { StatusBadge } from "./StatusBadge";

export async function LiveBadge() {
  return <StatusBadge initial={await fijiNowAtRequest()} />;
}

export async function LiveNowLine() {
  return <NowLine initial={await fijiNowAtRequest()} />;
}
