"use client";

import { useDeferredValue, useEffect, useMemo, useState } from "react";
import { flushSync } from "react-dom";
import { Search, X } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { LISTED_LINE, SHOPS, type Shop } from "@/lib/shops";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const norm = (s: string) => s.toLowerCase().replace(/['’.()!&-]/g, "").replace(/\s+/g, " ").trim();

function ShopPill({ shop }: { shop: Shop }) {
  return (
    <li
      id={shop.id}
      tabIndex={-1}
      className="board flex min-h-11 flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-[6px] px-3 py-2 transition-colors duration-300 outline-none"
    >
      <span className="min-w-0 font-medium">{shop.name}</span>
      <span className="flex flex-wrap items-center justify-end gap-1.5">
        {shop.isNew && <span className="rounded-full bg-brick px-2 py-0.5 text-[0.8125rem] font-semibold text-white">New</span>}
        {shop.tag && <span className="text-right text-[0.8125rem] leading-tight text-muted">{shop.tag}</span>}
      </span>
    </li>
  );
}

export default function ShopsDirectory({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  const Sub = headingAs === "h1" ? "h2" : "h3";
  const [query, setQuery] = useState("");
  // On phones the full A to Z list is very long, so it starts at A to C with a "Show all" button.
  // Every name stays in the HTML (hidden with CSS on small screens only).
  const [expanded, setExpanded] = useState(false);
  const lagging = useDeferredValue(query);
  // Clearing the search applies at once (the Gift Finder relies on it); typing stays deferred.
  const deferred = query ? lagging : "";

  // The Gift Finder clears the search before it jumps to a shop.
  useEffect(() => {
    const onReveal = () =>
      flushSync(() => {
        setQuery("");
        setExpanded(true);
      });
    window.addEventListener("sof:reveal-shop", onReveal);
    return () => window.removeEventListener("sof:reveal-shop", onReveal);
  }, []);

  const groups = useMemo(() => {
    const q = norm(deferred);
    const list = q ? SHOPS.filter((s) => norm(s.name).includes(q) || (s.tag && norm(s.tag).includes(q))) : SHOPS;
    const map = new Map<string, Shop[]>();
    for (const s of list) map.set(s.letter, [...(map.get(s.letter) ?? []), s]);
    return [...map.entries()];
  }, [deferred]);

  const count = groups.reduce((n, [, l]) => n + l.length, 0);
  const collapsed = !expanded && !deferred;
  const PREVIEW_GROUPS = 3;

  const jumpToLetter = (e: React.MouseEvent<HTMLAnchorElement>, L: string) => {
    e.preventDefault();
    flushSync(() => {
      setExpanded(true);
      setQuery("");
    });
    const el = document.getElementById(`letter-${L}`);
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", `#letter-${L}`);
  };
  const letters = new Set(SHOPS.map((s) => s.letter));

  return (
    <section id="shops" aria-labelledby="shops-title" className="section-y cv">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            as={headingAs}
            id="shops-title"
            eyebrow="The shops, A to Z"
            title="Meet the shops."
            intro="Over 90 locally owned shops and services under one roof. Here are the ones on our list today."
          />
          <div className="w-full lg:max-w-[24rem]">
            <label htmlFor="shop-search" className="mb-2 block font-semibold">
              Search the shops
            </label>
            <div className="relative">
              <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted" strokeWidth={1.5} />
              <input
                id="shop-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Try candles, leather, books"
                autoComplete="off"
                className="h-13 w-full rounded-[6px] border border-line bg-board pr-12 pl-12 text-base placeholder:text-muted focus:border-ink"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-1 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-md hover:text-brick"
                >
                  <X aria-hidden="true" className="size-5" strokeWidth={1.5} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Sticks under the header while the list scrolls past */}
        <nav aria-label="Shops A to Z" className="sticky top-16 z-20 -mx-[var(--gutter)] mt-8 border-y border-line bg-cream/95 backdrop-blur-sm md:mx-0">
          <ul className="no-scrollbar flex overflow-x-auto px-[calc(var(--gutter)-0.5rem)] md:justify-between md:px-0">
            {ALPHABET.map((L) =>
              letters.has(L) ? (
                <li key={L}>
                  <a
                    href={`#letter-${L}`}
                    onClick={(e) => jumpToLetter(e, L)}
                    className="inline-flex size-11 items-center justify-center rounded-[4px] font-display text-lg font-bold transition-colors hover:bg-board hover:text-brick"
                  >
                    {L}
                  </a>
                </li>
              ) : (
                <li key={L}>
                  <a
                    role="link"
                    aria-disabled="true"
                    aria-label={`${L}: no shops listed yet`}
                    className="inline-flex size-11 cursor-default items-center justify-center font-display text-lg text-[#a8987c]"
                  >
                    {L}
                  </a>
                </li>
              ),
            )}
          </ul>
        </nav>

        <p className="mt-4 text-[0.9375rem] text-muted" aria-live="polite">
          {deferred ? `${count} ${count === 1 ? "shop matches" : "shops match"} "${deferred}"` : `${LISTED_LINE}, A to Z`}
        </p>

        {count === 0 ? (
          <p className="mt-8 max-w-xl text-lg">No shop by that name on our list yet. New makers join all the time, so stop in and ask at the front.</p>
        ) : (
          <div className="mt-6 gap-x-6 sm:columns-2 lg:columns-3">
            {groups.map(([letter, shops], gi) => (
              <div
                key={letter}
                id={`letter-${letter}`}
                className={`mb-6 scroll-mt-[132px] break-inside-avoid ${collapsed && gi >= PREVIEW_GROUPS ? "max-sm:hidden" : ""}`}
              >
                <Sub className="mb-2 flex items-center gap-3 font-display text-2xl font-bold text-brick">
                  {letter}
                  <span aria-hidden="true" className="h-px flex-1 bg-line" />
                </Sub>
                <ul className="grid gap-1.5">
                  {shops.map((s) => (
                    <ShopPill key={s.id} shop={s} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {collapsed && count > 0 && (
          <button
            type="button"
            onClick={() => {
              flushSync(() => setExpanded(true));
              // keep keyboard and screen reader users in place: focus the first newly shown shop
              document.querySelector<HTMLElement>(`#letter-${groups[PREVIEW_GROUPS]?.[0]} li`)?.focus();
            }}
            className="btn btn-ghost w-full sm:hidden"
          >
            Show all {count} shops, A to Z
          </button>
        )}

        <p className="mt-6 font-display text-xl font-semibold">
          {LISTED_LINE}. New makers join all the time, so stop in and meet the rest.
        </p>
      </div>
    </section>
  );
}
