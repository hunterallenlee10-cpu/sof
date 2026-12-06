// JSON-LD. Only true things: no ratings, reviews, prices, awards or invented dates.
import { BUSINESS, MAPS_URL, SITE_URL } from "./business";
import { BRUDERGARTEN_HOURS, HOLIDAY_CLOSURES, MARKET_HOURS, WEEKDAYS, addDays, nextFirstFridayWeekend, nyLocalToUtc, nyParts, type Span } from "./hours";
import { FAQ } from "./faq";
import { PHOTOS } from "./photos";

const MARKET_ID = `${SITE_URL}/#market`;
const hhmm = (m: number) => `${String(Math.floor((m % 1440) / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/** Group days with identical hours into OpeningHoursSpecification entries. */
function openingHours(table: Record<number, Span>) {
  const groups = new Map<string, string[]>();
  for (const wd of [1, 2, 3, 4, 5, 6, 0]) {
    const span = table[wd];
    if (!span) continue;
    const key = `${hhmm(span.open)}-${hhmm(span.close)}`;
    groups.set(key, [...(groups.get(key) ?? []), WEEKDAYS[wd]]);
  }
  return [...groups.entries()].map(([key, days]) => {
    const [opens, closes] = key.split("-");
    return { "@type": "OpeningHoursSpecification", dayOfWeek: days, opens, closes };
  });
}

/** Holiday closures, when the owner adds any (lib/hours.ts), as specialOpeningHoursSpecification. */
function closedDays(kind: "market" | "brudergarten") {
  const days = HOLIDAY_CLOSURES.filter((c) => c[kind]);
  if (!days.length) return {};
  return {
    specialOpeningHoursSpecification: days.map((c) => ({
      "@type": "OpeningHoursSpecification",
      validFrom: c.date,
      validThrough: c.date,
      opens: "00:00",
      closes: "00:00",
    })),
  };
}

const address = {
  "@type": "PostalAddress",
  streetAddress: BUSINESS.street,
  addressLocality: BUSINESS.city,
  addressRegion: BUSINESS.region,
  postalCode: BUSINESS.postalCode,
  addressCountry: BUSINESS.country,
};

export function marketSchema() {
  return {
    "@type": "ShoppingCenter",
    "@id": MARKET_ID,
    name: BUSINESS.name,
    alternateName: BUSINESS.shortName,
    description:
      "A two-floor local makers market with over 90 locally owned shops and services, eateries and a beer garden in the former Leonardtown Building Supply on Duke Street in Leonardtown, Maryland.",
    url: `${SITE_URL}/`,
    telephone: BUSINESS.phoneSchema,
    email: BUSINESS.email,
    logo: `${SITE_URL}/logo.png`,
    image: `${SITE_URL}${PHOTOS.storefront.src.src}`,
    address,
    geo: { "@type": "GeoCoordinates", latitude: BUSINESS.geo.lat, longitude: BUSINESS.geo.lng },
    hasMap: MAPS_URL,
    openingHoursSpecification: openingHours(MARKET_HOURS),
    ...closedDays("market"),
    foundingDate: String(BUSINESS.opened),
    sameAs: [BUSINESS.facebook, BUSINESS.instagram],
  };
}

export function brudergartenSchema() {
  return {
    "@type": "BarOrPub",
    "@id": `${SITE_URL}/#brudergarten`,
    name: "Brudergarten Beer Garden",
    url: BUSINESS.brudergarten,
    address,
    openingHoursSpecification: openingHours(BRUDERGARTEN_HOURS),
    ...closedDays("brudergarten"),
    containedInPlace: { "@id": MARKET_ID },
  };
}

export function faqSchema() {
  return {
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };
}

export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}

export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#org`,
    name: BUSINESS.name,
    alternateName: BUSINESS.shortName,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/logo.png`,
    email: BUSINESS.email,
    telephone: BUSINESS.phoneSchema,
    foundingDate: String(BUSINESS.opened),
    sameAs: [BUSINESS.facebook, BUSINESS.instagram],
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: BUSINESS.name,
    url: `${SITE_URL}/`,
    publisher: { "@id": `${SITE_URL}/#org` },
    inLanguage: "en-US",
  };
}

/** ISO with New York's offset for a New York wall-clock time. */
function nyIso(year: number, month: number, day: number, minutes: number) {
  const utc = nyLocalToUtc(year, month, day, minutes);
  const off = Math.round((Date.UTC(year, month - 1, day, Math.floor(minutes / 60), minutes % 60) - utc.getTime()) / 60000);
  const sign = off < 0 ? "-" : "+";
  const a = Math.abs(off);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${year}-${pad(month)}-${pad(day)}T${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}:00${sign}${pad(Math.floor(a / 60))}:${pad(a % 60)}`;
}
const isoDate = (d: { year: number; month: number; day: number }) =>
  `${d.year}-${String(d.month).padStart(2, "0")}-${String(d.day).padStart(2, "0")}`;

/**
 * The next trivia night, karaoke night and First Friday Weekend Sales as Events. Only known facts: trivia's
 * 7 to 9 PM, karaoke's day (no time is published, so the date alone), the sale weekend's dates.
 * Called from a cached function that is refreshed daily, so the dates never go stale.
 */
export function eventsSchema(now: Date) {
  const t = nyParts(now);
  const next = (weekday: number) => addDays(t.year, t.month, t.day, (weekday - t.weekday + 7) % 7);
  // Tonight's trivia counts until it ends at 9 PM; after that, next week's.
  const wed = t.weekday === 3 && t.minutes >= 21 * 60 ? addDays(t.year, t.month, t.day, 7) : next(3);
  const thu = next(4);
  const ff = nextFirstFridayWeekend(now);
  const bru = {
    "@type": "Place",
    name: "Brudergarten Beer Garden at Shepherd's Old Field Market",
    address,
  };
  const base = {
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    organizer: { "@id": `${SITE_URL}/#org` },
  };
  return [
    {
      "@type": "Event",
      ...base,
      name: "Trivia Night at Brudergarten",
      description: "Weekly trivia, indoors at Brudergarten, for teams of 2 to 6.",
      startDate: nyIso(wed.year, wed.month, wed.day, 19 * 60),
      endDate: nyIso(wed.year, wed.month, wed.day, 21 * 60),
      location: bru,
      url: `${SITE_URL}/events`,
    },
    {
      "@type": "Event",
      ...base,
      name: "Karaoke Night at Brudergarten",
      description: "Karaoke every Thursday night at Brudergarten.",
      startDate: isoDate(thu),
      location: bru,
      url: `${SITE_URL}/events`,
    },
    {
      "@type": "SaleEvent",
      ...base,
      name: "First Friday Weekend Sales",
      description: "Sales at select shops throughout the market, the first weekend of each month that includes a Friday.",
      startDate: isoDate(ff.friday),
      endDate: isoDate(ff.sunday),
      location: { "@id": MARKET_ID },
      url: `${SITE_URL}/events`,
    },
  ];
}
