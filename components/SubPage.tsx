import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import JsonLd from "./JsonLd";
import { breadcrumbSchema, graph } from "@/lib/schema";

export type Crumb = { name: string; path: string };

/** Breadcrumbs (visible and in JSON-LD) above a sub-page's main section. */
export function Breadcrumbs({ trail, schema = [] }: { trail: Crumb[]; schema?: object[] }) {
  const all = [{ name: "Home", path: "/" }, ...trail];
  return (
    <>
      <JsonLd data={graph(breadcrumbSchema(all), ...schema)} />
      <nav aria-label="Breadcrumb" className="container-x pt-6 lg:pt-8">
        <ol className="flex flex-wrap items-center gap-1 text-[0.9375rem] text-muted">
          {all.map((c, i) => (
            <li key={c.path} className="flex items-center gap-1">
              {i > 0 && <ChevronRight aria-hidden="true" className="size-4" strokeWidth={1.5} />}
              {i === all.length - 1 ? (
                <span aria-current="page" className="font-medium text-ink">
                  {c.name}
                </span>
              ) : (
                <Link href={c.path} className="link-u inline-flex min-h-11 items-center">
                  {c.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

/** "Keep exploring": internal links between the sub-pages, each with a line of local context. */
export function KeepExploring({ links }: { links: { href: string; title: string; line: string }[] }) {
  return (
    <section aria-labelledby="explore-title" className="section-y border-t border-line">
      <div className="container-x">
        <h2 id="explore-title" className="t-h2">
          Keep exploring
        </h2>
        <ul className="head-gap grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="board lift group flex h-full flex-col justify-between gap-6 rounded-[8px] p-6">
                <span>
                  <span className="t-h3 block group-hover:text-brick">{l.title}</span>
                  <span className="mt-2 block text-ink/80">{l.line}</span>
                </span>
                <ArrowRight aria-hidden="true" className="nudge size-5 text-brick" strokeWidth={1.75} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export const EXPLORE = {
  shops: { href: "/shops", title: "Shops A to Z", line: "Over 90 local makers and small businesses on two floors in Leonardtown." },
  eat: { href: "/eat-and-drink", title: "Eat and drink", line: "Botanic Deli and Cafe, Bowl 29 and Juice Buzz, right inside the market." },
  bru: { href: "/brudergarten", title: "Brudergarten", line: "The beer garden out back: 20 taps, cocktails and yard games." },
  events: { href: "/events", title: "Events", line: "Trivia Wednesdays, karaoke Thursdays and First Friday Weekend Sales." },
  visit: { href: "/visit", title: "Hours and directions", line: "22725 Duke Street, Leonardtown. Open Tuesday to Sunday." },
  sell: { href: "/sell-at-sof-market", title: "Sell at SOF Market", line: "A few spaces are open for unique products not already in the market." },
} as const;
