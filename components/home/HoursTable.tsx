"use client";

import { hoursTable, type FijiNow } from "@/lib/hours";
import { useFijiNow } from "@/lib/useFijiNow";

const rows = hoursTable();

export function HoursTable({ initial }: { initial: FijiNow | null }) {
  const now = useFijiNow(initial);

  return (
    <table className="w-full border-collapse text-left">
      <caption className="sr-only">Opening hours, Fiji time</caption>
      <tbody>
        {rows.map((row) => {
          const today = row.day === now?.weekday;
          return (
            <tr
              key={row.day}
              aria-current={today ? "date" : undefined}
              className={`border-b border-gold/30 ${today ? "text-gold-text" : ""}`}
            >
              <th
                scope="row"
                className={`py-3 pr-4 font-semibold ${today ? "" : "text-ink"}`}
              >
                {row.label}
                {today && <span className="sr-only"> (today)</span>}
              </th>
              <td
                className={`py-3 text-right tabular-nums ${
                  today ? "font-semibold" : "text-ink-soft"
                }`}
              >
                {row.hours}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
