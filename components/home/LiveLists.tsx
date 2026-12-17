import { fijiNowAtRequest } from "@/lib/fijiNowAtRequest";
import { HoursTable } from "./HoursTable";
import { SpecialsList } from "./SpecialsList";

export async function LiveSpecialsList() {
  return <SpecialsList initial={await fijiNowAtRequest()} />;
}

export async function LiveHoursTable() {
  return <HoursTable initial={await fijiNowAtRequest()} />;
}
