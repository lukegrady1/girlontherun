"use client";

import { hours } from "@/lib/site";
import { useTodayIndex } from "./OpenNow";

/* Seven rows; today's is set in italic cherry once the client knows the day. */
export function HoursTable({ dark = false }: { dark?: boolean }) {
  const today = useTodayIndex();
  return (
    <table className="w-full border-collapse text-left">
      <caption className="sr-only">Opening hours</caption>
      <tbody>
        {hours.map((h, i) => {
          const isToday = i === today;
          return (
            <tr
              key={h.day}
              className={`border-b ${dark ? "border-white/15" : "border-line"} ${isToday ? "text-red" : ""}`}
            >
              <th scope="row" className={`py-2.5 pr-4 font-serif text-xl font-normal ${isToday ? "italic" : ""}`}>
                {h.day}
                {isToday && <span className="t-tag ml-2 align-middle text-[0.62rem]">Today</span>}
              </th>
              <td className="py-2.5 text-right text-[0.95rem] tabular-nums">{h.label}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
