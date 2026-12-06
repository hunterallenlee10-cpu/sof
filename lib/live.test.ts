import { describe, expect, it } from "vitest";
import { computeLive, liveScript, liveVars, type LiveConfig } from "./live";
import { LIVE_CONFIG, live, nextFirstFridayWeekend } from "./hours";

// December 2026 is Eastern Standard Time (UTC-5). Dec 7 2026 is a Monday.
const at = (iso: string) => new Date(`${iso}-05:00`);

describe("QA times from the brief", () => {
  it("Monday noon: market closed today, Brudergarten closed, both point to Tuesday", () => {
    const l = live(at("2026-12-07T12:00:00"));
    expect(l.market).toMatchObject({ state: "closed", headline: "Closed today", detail: "Opens tomorrow 10 AM" });
    expect(l.brudergarten).toMatchObject({ state: "closed", pill: "Taps open tomorrow at 4 PM" });
  });

  it("Tuesday 9:59 is not open yet, 10:00 is open", () => {
    expect(live(at("2026-12-08T09:59:00")).market).toMatchObject({ state: "later", pill: "Opens today at 10 AM" });
    expect(live(at("2026-12-08T10:00:00")).market).toMatchObject({ state: "open", pill: "Open now until 7 PM" });
    expect(live(at("2026-12-08T10:00:00")).brudergarten).toMatchObject({ state: "later", pill: "Taps open today at 4 PM" });
  });

  it("Friday night at 12:30 AM (early Saturday): Brudergarten still pouring until 1 AM, market opens at 10", () => {
    const l = live(at("2026-12-12T00:30:00"));
    expect(l.wd).toBe(6);
    expect(l.brudergarten).toMatchObject({ state: "open", until: "1 AM", pill: "Pouring now until 1 AM" });
    expect(l.market).toMatchObject({ state: "later", detail: "10 AM to 7 PM" });
  });

  it("1 AM on Saturday is closing time, then the taps reopen at 11 AM", () => {
    expect(live(at("2026-12-12T00:59:00")).brudergarten.state).toBe("open");
    expect(live(at("2026-12-12T01:00:00")).brudergarten).toMatchObject({ state: "later", pill: "Taps open today at 11 AM" });
  });

  it("Sunday 5:01 PM: market closed until Tuesday, Brudergarten pouring until 7", () => {
    const l = live(at("2026-12-13T17:01:00"));
    expect(l.market).toMatchObject({ state: "closed", headline: "Closed now", detail: "Opens Tuesday 10 AM" });
    expect(l.brudergarten).toMatchObject({ state: "open", pill: "Pouring now until 7 PM" });
  });

  it("Sunday night does not run past midnight into Monday", () => {
    expect(live(at("2026-12-14T00:30:00")).brudergarten.state).toBe("closed");
  });

  it("4:59 PM vs 5:00 PM on Sunday is the market's minute boundary", () => {
    expect(live(at("2026-12-13T16:59:00")).market.state).toBe("open");
    expect(live(at("2026-12-13T17:00:00")).market.state).toBe("closed");
  });
});

describe("visitor time zone never matters", () => {
  it("gives the same answer for the same instant under any process TZ", () => {
    const instant = at("2026-12-12T00:30:00").getTime();
    const base = JSON.stringify(computeLive(instant, LIVE_CONFIG));
    const before = process.env.TZ;
    for (const tz of ["Pacific/Honolulu", "Asia/Tokyo", "Europe/London", "UTC"]) {
      process.env.TZ = tz;
      expect(JSON.stringify(computeLive(instant, LIVE_CONFIG))).toBe(base);
    }
    process.env.TZ = before;
  });

  it("handles the daylight saving change (Nov 1 2026, 2 AM)", () => {
    // 10 AM EST on Tuesday Nov 3 is 15:00 UTC
    expect(computeLive(Date.parse("2026-11-03T15:00:00Z"), LIVE_CONFIG).market.state).toBe("open");
    // 10 AM EDT on Tuesday Oct 27 is 14:00 UTC
    expect(computeLive(Date.parse("2026-10-27T14:00:00Z"), LIVE_CONFIG).market.state).toBe("open");
    expect(computeLive(Date.parse("2026-10-27T13:59:00Z"), LIVE_CONFIG).market.state).toBe("later");
  });
});

describe("holiday closures", () => {
  const cfg: LiveConfig = { ...LIVE_CONFIG, closures: [{ date: "2026-12-08", market: true, brudergarten: false }] };
  it("closes the market on a listed day and skips it when pointing to the next opening", () => {
    const l = computeLive(at("2026-12-08T12:00:00").getTime(), cfg);
    expect(l.market).toMatchObject({ state: "closed", headline: "Closed today", detail: "Opens tomorrow 10 AM" });
    expect(computeLive(at("2026-12-07T12:00:00").getTime(), cfg).market.detail).toBe("Opens Wednesday 10 AM");
    expect(l.brudergarten.state).toBe("later");
  });
  it("ships with no invented closures", () => {
    expect(LIVE_CONFIG.closures).toEqual([]);
  });
});

describe("Christmas season", () => {
  it("counts down in New York days and says Merry Christmas on the day", () => {
    expect(live(at("2026-12-06T23:30:00"))).toMatchObject({ season: "xmas", xmas: 19, xmasLabel: "days until Christmas" });
    expect(live(at("2026-12-24T09:00:00"))).toMatchObject({ xmas: 1, xmasLabel: "day until Christmas" });
    expect(live(at("2026-12-25T09:00:00"))).toMatchObject({ xmas: 0, xmasLabel: "Merry Christmas" });
  });
  it("switches to the off-season state on December 26 and stays off until November", () => {
    expect(live(at("2026-12-26T00:00:00"))).toMatchObject({ season: "off", xmas: null });
    expect(live(new Date("2027-07-04T12:00:00-04:00")).season).toBe("off");
    expect(live(new Date("2026-11-01T12:00:00-05:00")).season).toBe("xmas");
  });
});

describe("First Friday line matches nextFirstFridayWeekend for two years of days", () => {
  it("agrees every day", () => {
    for (let i = 0; i < 730; i++) {
      const d = new Date(Date.UTC(2026, 0, 1, 17) + i * 86400000);
      const w = nextFirstFridayWeekend(d);
      const expected = w.isNow ? `On now, through ${w.sunday.longLabel}.` : `Next: ${w.friday.longLabel} to ${w.sunday.longLabel}.`;
      expect(live(d).firstFriday).toBe(expected);
    }
  });
});

describe("the inline head script", () => {
  it("is self-contained and computes exactly what the module computes, minute by minute for a week", () => {
    const script = liveScript(LIVE_CONFIG);
    expect(script.length).toBeLessThan(8000) // unminified source; about 1.6 KB gzipped;
    // Pull F, C and V back out by evaluating the script body with a fake DOM.
    const set: Record<string, string> = {};
    const attrs: Record<string, string> = {};
    let now = at("2026-12-07T00:00:00").getTime();
    const fakeWindow = {
      location: { search: "" },
      document: {
        documentElement: {
          setAttribute: (k: string, v: string) => (attrs[k] = String(v)),
          style: { setProperty: (k: string, v: string) => (set[k] = v) },
        },
      },
      setInterval: () => 0,
      Date: { now: () => now, parse: Date.parse },
    };
    const run = new Function("location", "document", "setInterval", "Date", "URLSearchParams", "Intl", "Math", "JSON", script);
    for (let i = 0; i < 7 * 24 * 60; i += 7) {
      now = at("2026-12-07T00:00:00").getTime() + i * 60000;
      run(fakeWindow.location, fakeWindow.document, fakeWindow.setInterval, Object.assign(function (t: number) {
        return new Date(t);
      }, { now: () => now, parse: Date.parse, UTC: Date.UTC }), URLSearchParams, Intl, Math, JSON);
      const l = live(new Date(now));
      const v = liveVars(l);
      for (const k of Object.keys(v)) expect(set[`--live-${k}`]).toBe(JSON.stringify(v[k]));
      expect(attrs["data-market"]).toBe(l.market.state);
      expect(attrs["data-bru"]).toBe(l.brudergarten.state);
      expect(attrs["data-wd"]).toBe(String(l.wd));
    }
  });
});
