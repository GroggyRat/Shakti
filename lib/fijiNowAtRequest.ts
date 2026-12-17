import { connection } from "next/server";
import { getFijiNow, type FijiNow } from "./hours";

/**
 * Fiji time for the request being served. Waits for a real request so
 * the time is never frozen into the static build. Use inside <Suspense>.
 */
export async function fijiNowAtRequest(): Promise<FijiNow> {
  await connection();
  return getFijiNow();
}
