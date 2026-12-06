/* eslint-disable no-var -- computeLive() is serialised into an inline script; plain var keeps it a self-contained ES5 function. */
// Every "right now" value on the site comes from computeLive(): the hero tag, the nav pill, the Brudergarten
// pill, today's row in the hours tables, the Christmas countdown and the First Friday line.
//
// computeLive() is fully self-contained (no imports, no outer variables) so it can be serialised with
// Function.prototype.toString into a ~2 KB inline <head> script. That script writes the live words into CSS
// custom properties and data- attributes on <html> before the first paint, so the static page is already
// correct when it appears: no "neutral then real" text swap, and nothing for React to hydrate or mismatch.
// lib/hours.ts wraps the same function for tests, JSON-LD and the Visit Planner, so there is one implementation.
//
// All of it runs in America/New_York, whatever time zone the visitor's device is in.

/** [open, close] in minutes from local midnight; close can pass 1440 (after midnight). null = closed. */
export type LiveSpan = [number, number] | null;

export type LiveConfig = {
  /** Index 0 (Sunday) to 6 (Saturday) */
  market: LiveSpan[];
  brudergarten: LiveSpan[];
  /** Days the market and/or Brudergarten are closed outside the weekly pattern, "YYYY-MM-DD" in New York. */
  closures: { date: string; market: boolean; brudergarten: boolean }[];
};

export type Live = {
  /** New York weekday, 0 = Sunday */
  wd: number;
  /** New York date, YYYY-MM-DD */
  iso: string;
  market: { state: "open" | "later" | "closed"; headline: string; detail: string; pill: string };
  brudergarten: { state: "open" | "later" | "closed"; until: string | null; pill: string };
  /** "xmas" from November 1 through December 25, otherwise "off" */
  season: "xmas" | "off";
  /** Days until Christmas, or null outside the season */
  xmas: number | null;
  xmasLabel: string;
  /** First Friday Weekend Sales line, e.g. "Next: Friday, January 1 to Sunday, January 3." */
  firstFriday: string;
};

export function computeLive(nowMs: number, cfg: LiveConfig): Live {
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var DAY = 86400000;

  var fmt = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  });
  var p: Record<string, string> = {};
  fmt.formatToParts(new Date(nowMs)).forEach(function (x) {
    p[x.type] = x.value;
  });
  var y = +p.year;
  var m = +p.month;
  var d = +p.day;
  var wd = SHORT.indexOf(p.weekday);
  var min = (+p.hour % 24) * 60 + +p.minute;
  var today = Date.UTC(y, m - 1, d); // a New York calendar date as a UTC midnight, for day arithmetic only

  function isoOf(t: number) {
    var x = new Date(t);
    return x.getUTCFullYear() + "-" + ("0" + (x.getUTCMonth() + 1)).slice(-2) + "-" + ("0" + x.getUTCDate()).slice(-2);
  }
  function longOf(t: number) {
    var x = new Date(t);
    return DAYS[x.getUTCDay()] + ", " + MONTHS[x.getUTCMonth()] + " " + x.getUTCDate();
  }
  function time(mins: number) {
    var mm = mins % 1440;
    var h = Math.floor(mm / 60);
    var r = mm % 60;
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + (r ? ":" + ("0" + r).slice(-2) : "") + (h >= 12 ? " PM" : " AM");
  }
  function span(kind: "market" | "brudergarten", t: number): LiveSpan {
    var iso = isoOf(t);
    for (var i = 0; i < cfg.closures.length; i++) {
      if (cfg.closures[i].date === iso && cfg.closures[i][kind]) return null;
    }
    return cfg[kind][new Date(t).getUTCDay()];
  }
  /** The next day after today that `kind` opens: "tomorrow", "Tuesday" or (a week or more out) "Tuesday, January 5". */
  function next(kind: "market" | "brudergarten") {
    for (var i = 1; i <= 21; i++) {
      var t = today + i * DAY;
      var s = span(kind, t);
      if (s) return { label: i === 1 ? "tomorrow" : i < 7 ? DAYS[new Date(t).getUTCDay()] : longOf(t), open: s[0] };
    }
    return null;
  }

  // Market
  var market: Live["market"];
  var ms = span("market", today);
  if (ms && min >= ms[0] && min < ms[1]) {
    market = { state: "open", headline: "Open now", detail: "until " + time(ms[1]), pill: "Open now until " + time(ms[1]) };
  } else if (ms && min < ms[0]) {
    market = {
      state: "later",
      headline: "Open today",
      detail: time(ms[0]) + " to " + time(ms[1]),
      pill: "Opens today at " + time(ms[0]),
    };
  } else {
    var mn = next("market");
    var when = mn ? mn.label + " " + time(mn.open) : "soon";
    market = { state: "closed", headline: ms ? "Closed now" : "Closed today", detail: "Opens " + when, pill: "Opens " + when };
  }

  // Brudergarten: last night's late close (Friday and Saturday run to 1 AM) counts first.
  var bru: Live["brudergarten"];
  var yb = span("brudergarten", today - DAY);
  var tb = span("brudergarten", today);
  if (yb && yb[1] > 1440 && min < yb[1] - 1440) {
    bru = { state: "open", until: time(yb[1]), pill: "Pouring now until " + time(yb[1]) };
  } else if (tb && min >= tb[0] && min < tb[1]) {
    bru = { state: "open", until: time(tb[1]), pill: "Pouring now until " + time(tb[1]) };
  } else if (tb && min < tb[0]) {
    bru = { state: "later", until: null, pill: "Taps open today at " + time(tb[0]) };
  } else {
    var bn = next("brudergarten");
    bru = { state: "closed", until: null, pill: bn ? "Taps open " + bn.label + " at " + time(bn.open) : "Closed right now" };
  }

  // Christmas: the countdown runs November 1 to December 25, then the events band changes state.
  var inSeason = m === 11 || (m === 12 && d <= 25);
  var xmas = inSeason ? Math.round((Date.UTC(y, 11, 25) - today) / DAY) : null;
  var xmasLabel = xmas === null ? "" : xmas === 0 ? "Merry Christmas" : xmas === 1 ? "day until Christmas" : "days until Christmas";

  // First Friday Weekend Sales: the first weekend of each month that includes a Friday (its first Friday to that Sunday).
  var firstFriday = "";
  for (var k = 0; k < 3; k++) {
    var first = Date.UTC(y, m - 1 + k, 1);
    var fri = first + ((5 - new Date(first).getUTCDay() + 7) % 7) * DAY;
    var sun = fri + 2 * DAY;
    if (today <= sun) {
      firstFriday = today >= fri ? "On now, through " + longOf(sun) + "." : "Next: " + longOf(fri) + " to " + longOf(sun) + ".";
      break;
    }
  }

  return {
    wd: wd,
    iso: isoOf(today),
    market: market,
    brudergarten: bru,
    season: inSeason ? "xmas" : "off",
    xmas: xmas,
    xmasLabel: xmasLabel,
    firstFriday: firstFriday,
  };
}

/** Keys of the CSS custom properties the inline script writes, and the text each one carries. */
export function liveVars(l: Live): Record<string, string> {
  return {
    mh: l.market.headline,
    md: l.market.detail,
    mp: l.market.pill,
    bp: l.brudergarten.pill,
    xn: l.xmas === null ? "" : String(l.xmas),
    xl: l.xmasLabel,
    ff: l.firstFriday,
  };
}

/**
 * The inline <head> script. Runs before first paint, then every 30 seconds.
 * A ?now=2026-11-14T14:00:00-05:00 query pins the clock for QA and screenshots.
 */
export function liveScript(cfg: LiveConfig): string {
  return (
    "(function(){var C=" +
    JSON.stringify(cfg) +
    ",F=" +
    computeLive.toString() +
    ",V=" +
    liveVars.toString() +
    ";function n(){var s=new URLSearchParams(location.search).get('now'),t=s?Date.parse(s):NaN;return isNaN(t)?Date.now():t}" +
    "function a(){var L=F(n(),C),r=document.documentElement,v=V(L);r.setAttribute('data-wd',L.wd);" +
    "r.setAttribute('data-market',L.market.state);r.setAttribute('data-bru',L.brudergarten.state);r.setAttribute('data-season',L.season);" +
    "for(var k in v)r.style.setProperty('--live-'+k,JSON.stringify(v[k]));r.setAttribute('data-live','')}" +
    "try{a();setInterval(a,30000)}catch(e){}})()"
  );
}
