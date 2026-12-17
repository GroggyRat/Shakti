import { describe, expect, it } from "vitest";
import { categories, specials } from "@/content/menu";
import {
  formatTime,
  getFijiNow,
  getStatus,
  hoursTable,
  isOpenNow,
} from "./hours";

// A moment given in Fiji local time (UTC+12, no daylight saving).
// Week of 14 December 2026: Mon 14, Tue 15 … Sun 20.
function fiji(day: number, hour: number, minute = 0): Date {
  return new Date(Date.UTC(2026, 11, day, hour - 12, minute));
}

const statusAt = (day: number, hour: number, minute = 0) =>
  getStatus(getFijiNow(fiji(day, hour, minute)));

describe("getFijiNow", () => {
  it("reads the weekday and minutes in Fiji, not UTC", () => {
    // 22:00 UTC on Sunday 13 Dec is 10:00 Monday in Fiji
    expect(getFijiNow(new Date(Date.UTC(2026, 11, 13, 22, 0)))).toEqual({
      weekday: 1,
      minutes: 600,
    });
  });

  it("handles midnight as 0 minutes", () => {
    expect(getFijiNow(fiji(15, 0, 0))).toEqual({ weekday: 2, minutes: 0 });
  });
});

describe("the brief's cases", () => {
  it("Monday 10:00: closed, opens tomorrow", () => {
    const s = statusAt(14, 10);
    expect(s.open).toBe(false);
    expect(s.badge).toBe("Closed now, opens tomorrow at 9 AM");
    expect(s.nowLine).toBeNull();
  });

  it("Tuesday 08:30: opens at 9 today", () => {
    const s = statusAt(15, 8, 30);
    expect(s.open).toBe(false);
    expect(s.badge).toBe("Closed now, opens at 9 AM today");
    expect(s.sign).toEqual({ title: "Closed", detail: "Back at 9 AM today" });
    expect(s.nowLine).toBeNull();
  });

  it("Tuesday 10:00: open, breakfast line", () => {
    const s = statusAt(15, 10);
    expect(s.open).toBe(true);
    expect(s.badge).toBe("Open now, until 5 PM");
    expect(s.nowLine).toBe("Breakfast thaalis are on until 11.");
  });

  it("Friday 12:30: special line", () => {
    const s = statusAt(18, 12, 30);
    expect(s.open).toBe(true);
    expect(s.nowLine).toBe(
      "Today's special: South Indian meals, $20, until 2.",
    );
  });

  it("Thursday 12:30: lunch line", () => {
    const s = statusAt(17, 12, 30);
    expect(s.open).toBe(true);
    expect(s.nowLine).toBe("Lunch plates are on until 2.");
  });

  it("Saturday 13:59: open until 2", () => {
    const s = statusAt(19, 13, 59);
    expect(s.open).toBe(true);
    expect(s.badge).toBe("Open now, until 2 PM");
    expect(s.sign).toEqual({
      title: "Open till 2",
      detail: "Saturday, 9 AM to 2 PM",
    });
    expect(s.nowLine).toBe(
      "Today's special: poori and potato korma, $15, until 2.",
    );
  });

  it("Sunday 14:00: closed, opens Tuesday", () => {
    const s = statusAt(20, 14);
    expect(s.open).toBe(false);
    expect(s.badge).toBe("Closed now, opens Tuesday at 9 AM");
    expect(s.sign).toEqual({ title: "Closed", detail: "Back Tuesday at 9 AM" });
    expect(s.nowLine).toBeNull();
  });
});

describe("edges", () => {
  it("Sunday 11:30 shows the brief's example line", () => {
    expect(statusAt(20, 11, 30).nowLine).toBe(
      "Today's special: chole bhature, $15, until 2.",
    );
  });

  it("Tuesday has two specials", () => {
    expect(statusAt(15, 11, 15).nowLine).toBe(
      "Today's specials: parotta and veg korma or kothu parotta, $20, until 2.",
    );
  });

  it("Wednesday 11:30: no special and lunch not yet on", () => {
    expect(statusAt(16, 11, 30).nowLine).toBeNull();
  });

  it("Friday 14:00 to 17:00: open, no line", () => {
    const s = statusAt(18, 15);
    expect(s.badge).toBe("Open now, until 5 PM");
    expect(s.nowLine).toBeNull();
  });

  it("Friday 17:00: closed, opens tomorrow", () => {
    expect(statusAt(18, 17).badge).toBe("Closed now, opens tomorrow at 9 AM");
  });

  it("Saturday 18:00: closed, opens tomorrow", () => {
    expect(statusAt(19, 18).badge).toBe("Closed now, opens tomorrow at 9 AM");
  });

  it("Monday is never open", () => {
    for (let h = 0; h < 24; h++) {
      expect(isOpenNow({ weekday: 1, minutes: h * 60 })).toBe(false);
    }
  });

  it("opens at exactly 9:00", () => {
    expect(statusAt(16, 9).badge).toBe("Open now, until 5 PM");
  });
});

describe("helpers", () => {
  it("formats times", () => {
    expect(formatTime(540)).toBe("9 AM");
    expect(formatTime(720)).toBe("12 PM");
    expect(formatTime(1020)).toBe("5 PM");
    expect(formatTime(750)).toBe("12:30 PM");
  });

  it("builds the hours table, Monday first", () => {
    expect(hoursTable()).toEqual([
      { day: 1, label: "Monday", hours: "Closed" },
      { day: 2, label: "Tuesday", hours: "9 AM to 5 PM" },
      { day: 3, label: "Wednesday", hours: "9 AM to 5 PM" },
      { day: 4, label: "Thursday", hours: "9 AM to 5 PM" },
      { day: 5, label: "Friday", hours: "9 AM to 5 PM" },
      { day: 6, label: "Saturday", hours: "9 AM to 2 PM" },
      { day: 0, label: "Sunday", hours: "9 AM to 2 PM" },
    ]);
  });
});

describe("menu data", () => {
  it("every item has a price or a price note", () => {
    for (const item of [...categories.flatMap((c) => c.items), ...specials]) {
      expect(item.price !== undefined || item.priceNote !== undefined).toBe(
        true,
      );
    }
  });

  it("has no specials on Wednesday or Thursday", () => {
    expect(specials.some((s) => s.day === 3 || s.day === 4)).toBe(false);
  });
});
