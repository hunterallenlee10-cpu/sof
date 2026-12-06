"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Navigation, Phone } from "lucide-react";
import PlanButton from "./PlanButton";
import { BUSINESS, MAPS_URL } from "@/lib/business";

/**
 * Phones and tablets: a Call / Directions / Plan My Visit bar once the hero's own buttons scroll away, with
 * Back to top inside it (so it can never cover content or sit on top of the bar).
 * Desktop: a small Back to top button in the page margin, hidden again as the footer arrives.
 * Visibility comes from IntersectionObserver on two sentinels in the layout (60vh and 150vh tall), not from
 * a scroll listener.
 */
export default function MobileBar() {
  const [showBar, setShowBar] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [nearFooter, setNearFooter] = useState(false);

  useEffect(() => {
    const bar = document.getElementById("sentinel-bar");
    const top = document.getElementById("sentinel-top");
    const footer = document.getElementById("site-footer");
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === bar) setShowBar(!e.isIntersecting && e.boundingClientRect.top < 0);
        if (e.target === top) setShowTop(!e.isIntersecting && e.boundingClientRect.top < 0);
        if (e.target === footer) setNearFooter(e.isIntersecting);
      }
    });
    [bar, top, footer].forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  const floating = showTop && !nearFooter;

  return (
    <>
      {/* Desktop: sits in the right-hand margin, never over the content column */}
      <button
        type="button"
        onClick={toTop}
        aria-label="Back to top"
        inert={!floating}
        className={`fixed bottom-6 z-30 hidden size-11 items-center justify-center rounded-full border border-line bg-paper shadow-lift transition-[opacity,transform,border-color] duration-200 hover:border-ink lg:inline-flex ${
          floating ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
        style={{ right: "max(6px, calc((100vw - 1176px) / 2 - 76px))" }}
      >
        <ArrowUp aria-hidden="true" className="size-5" strokeWidth={1.5} />
      </button>

      <div
        inert={!showBar}
        className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-cream/95 px-3 pt-2 pb-[max(8px,env(safe-area-inset-bottom))] backdrop-blur-md transition-transform duration-200 lg:hidden ${
          showBar ? "translate-y-0" : "pointer-events-none translate-y-full"
        }`}
      >
        <nav
          aria-label="Quick actions"
          className="mx-auto grid max-w-md grid-cols-[1fr_1fr_1.4fr_auto] gap-1.5 pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)] min-[360px]:gap-2"
        >
          <a href={BUSINESS.phoneHref} className="btn btn-ghost px-1.5 text-[0.9375rem] max-[359px]:text-[0.875rem]">
            <Phone aria-hidden="true" className="size-4 max-[379px]:hidden" strokeWidth={1.5} /> Call
          </a>
          <a href={MAPS_URL} target="_blank" rel="noopener" className="btn btn-ghost px-1.5 text-[0.9375rem] max-[359px]:text-[0.875rem]">
            <Navigation aria-hidden="true" className="size-4 max-[379px]:hidden" strokeWidth={1.5} /> Directions
          </a>
          <PlanButton className="btn btn-primary px-1.5 text-[0.9375rem] whitespace-nowrap max-[359px]:text-[0.875rem]" />
          <button
            type="button"
            onClick={toTop}
            aria-label="Back to top"
            className={`inline-flex size-11 items-center justify-center self-center rounded-full border border-line bg-paper transition-opacity hover:border-ink ${
              showTop ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            tabIndex={showTop ? 0 : -1}
            aria-hidden={!showTop}
          >
            <ArrowUp aria-hidden="true" className="size-5" strokeWidth={1.5} />
          </button>
        </nav>
      </div>
    </>
  );
}
