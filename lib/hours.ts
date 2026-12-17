// Open/closed logic, always in Fiji time (Pacific/Fiji), never the
// visitor's own clock zone. Hours come from content/site.ts, dishes and
// prices from content/menu.ts.

import { formatPrice, specialsFor, type Weekday } from "@/content/menu";
import { site, weeklyHours } from "@/content/site";

export type FijiNow = {
  /** 0 = Sunday … 6 = Saturday */
  weekday: Weekday;
  /** Minutes since midnight */
  minutes: number;
};

export type Status = {
  open: boolean;
  /** Text for the open/closed badge. */
  badge: string;
  /** The sign under the lotus in the hero arch. */
  sign: { title: string; detail: string };
  /** The "now" line under the hero text, or null for none. */
  nowLine: string | null;
  weekday: Weekday;
};

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

const WEEKDAY_INDEX: Record<string, Weekday> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

const BREAKFAST_END = 11 * 60;
const SPECIALS_START = 11 * 60;
const SPECIALS_END = 14 * 60;
const LUNCH_START = 12 * 60;
const LUNCH_END = 14 * 60;

const fijiFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: site.timeZone,
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/** The weekday and minutes since midnight in Fiji at the given moment. */
export function getFijiNow(date: Date = new Date()): FijiNow {
  const parts = Object.fromEntries(
    fijiFormat.formatToParts(date).map((p) => [p.type, p.value]),
  );
  return {
    weekday: WEEKDAY_INDEX[parts.weekday],
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

export function isOpenNow(now: FijiNow): boolean {
  const hours = weeklyHours[now.weekday];
  return (
    hours !== null && now.minutes >= hours.open && now.minutes < hours.close
  );
}

/** 540 → "9 AM", 1020 → "5 PM", 750 → "12:30 PM". */
export function formatTime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const suffix = h < 12 ? "AM" : "PM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return m === 0
    ? `${h12} ${suffix}`
    : `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** The hour only, for the now line: 840 → "2", 660 → "11". */
function shortHour(minutes: number): string {
  const h = Math.floor(minutes / 60) % 12;
  return String(h === 0 ? 12 : h);
}

function nextDay(day: Weekday, offset: number): Weekday {
  return ((day + offset) % 7) as Weekday;
}

function badgeText(now: FijiNow): string {
  const today = weeklyHours[now.weekday];

  if (today && now.minutes >= today.open && now.minutes < today.close) {
    return `Open now, until ${formatTime(today.close)}`;
  }
  if (today && now.minutes < today.open) {
    return `Closed now, opens at ${formatTime(today.open)} today`;
  }

  for (let offset = 1; offset <= 7; offset++) {
    const day = nextDay(now.weekday, offset);
    const hours = weeklyHours[day];
    if (!hours) continue;
    const when = offset === 1 ? "tomorrow" : DAY_NAMES[day];
    return `Closed now, opens ${when} at ${formatTime(hours.open)}`;
  }
  return "Closed now";
}

function signText(now: FijiNow): Status["sign"] {
  const today = weeklyHours[now.weekday];

  if (today && now.minutes >= today.open && now.minutes < today.close) {
    return {
      title: `Open till ${shortHour(today.close)}`,
      detail: `${DAY_NAMES[now.weekday]}, ${formatTime(today.open)} to ${formatTime(today.close)}`,
    };
  }
  if (today && now.minutes < today.open) {
    return {
      title: "Closed",
      detail: `Back at ${formatTime(today.open)} today`,
    };
  }
  for (let offset = 1; offset <= 7; offset++) {
    const day = nextDay(now.weekday, offset);
    const hours = weeklyHours[day];
    if (!hours) continue;
    const when = offset === 1 ? "tomorrow" : DAY_NAMES[day];
    return {
      title: "Closed",
      detail: `Back ${when} at ${formatTime(hours.open)}`,
    };
  }
  return { title: "Closed", detail: "" };
}

function nowLineText(now: FijiNow): string | null {
  if (!isOpenNow(now)) return null;
  const { weekday, minutes } = now;

  if (minutes < BREAKFAST_END) {
    return `Breakfast thaalis are on until ${shortHour(BREAKFAST_END)}.`;
  }

  const todays = specialsFor(weekday);
  if (
    todays.length > 0 &&
    minutes >= SPECIALS_START &&
    minutes < SPECIALS_END
  ) {
    const names = todays.map((s) => s.inSentence).join(" or ");
    const prices = [...new Set(todays.map((s) => s.price))];
    const price =
      prices.length === 1 && prices[0] !== undefined
        ? formatPrice(prices[0])
        : todays
            .map((s) => (s.price !== undefined ? formatPrice(s.price) : ""))
            .join(" or ");
    const label = todays.length > 1 ? "Today's specials" : "Today's special";
    return `${label}: ${names}, ${price}, until ${shortHour(SPECIALS_END)}.`;
  }

  if (
    (weekday === 3 || weekday === 4) &&
    minutes >= LUNCH_START &&
    minutes < LUNCH_END
  ) {
    return `Lunch plates are on until ${shortHour(LUNCH_END)}.`;
  }

  return null;
}

export function getStatus(now: FijiNow): Status {
  return {
    open: isOpenNow(now),
    badge: badgeText(now),
    sign: signText(now),
    nowLine: nowLineText(now),
    weekday: now.weekday,
  };
}

export type HoursRow = { day: Weekday; label: string; hours: string };

/** The hours table, Monday first. */
export function hoursTable(): HoursRow[] {
  const order: Weekday[] = [1, 2, 3, 4, 5, 6, 0];
  return order.map((day) => {
    const h = weeklyHours[day];
    return {
      day,
      label: DAY_NAMES[day],
      hours: h ? `${formatTime(h.open)} to ${formatTime(h.close)}` : "Closed",
    };
  });
}

/** schema.org openingHoursSpecification, for the JSON-LD in step 6. */
export function openingHoursSpecification() {
  const hhmm = (m: number) =>
    `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  return ([0, 1, 2, 3, 4, 5, 6] as Weekday[])
    .filter((day) => weeklyHours[day] !== null)
    .map((day) => {
      const h = weeklyHours[day]!;
      return {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: `https://schema.org/${DAY_NAMES[day]}`,
        opens: hhmm(h.open),
        closes: hhmm(h.close),
      };
    });
}
