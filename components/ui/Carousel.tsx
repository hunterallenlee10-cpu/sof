"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * A horizontal snap row of equal cards: swipe, trackpad, keyboard (the row is focusable, arrow keys scroll it)
 * and previous / next buttons that switch off at the ends. The edges fade only where more cards wait.
 * The ends are found with IntersectionObserver (no scroll listener); the progress bar is a CSS scroll-driven
 * animation, so scrolling costs no JavaScript at all. From `gridFrom` up, the row becomes a plain grid.
 */
export default function Carousel({
  id,
  label,
  children,
  header,
  gridFrom = "xl",
}: {
  id: string;
  label: string;
  children: ReactNode;
  header: ReactNode;
  gridFrom?: "xl" | "none";
}) {
  const row = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const items = el.children;
    const first = items[0];
    const last = items[items.length - 1];
    if (!first || !last) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const full = e.intersectionRatio > 0.97;
          if (e.target === first) setAtStart(full);
          if (e.target === last) setAtEnd(full);
        }
      },
      { root: el, threshold: [0, 0.97, 1] },
    );
    io.observe(first);
    io.observe(last);
    return () => io.disconnect();
  }, []);

  const go = (dir: 1 | -1) => {
    const el = row.current;
    if (!el) return;
    const card = el.children[0] as HTMLElement | undefined;
    const step = card ? card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "16") : el.clientWidth * 0.8;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step, behavior: still ? "auto" : "smooth" });
  };

  const grid = gridFrom === "xl";
  const btn =
    "inline-flex size-12 items-center justify-center rounded-full border border-ink transition-[background-color,color,opacity] hover:bg-ink hover:text-cream disabled:pointer-events-none disabled:opacity-30";

  return (
    <div className="carousel" style={{ timelineScope: `--${id}` } as React.CSSProperties}>
      <div className="container-x flex items-end justify-between gap-6">
        {header}
        <div className={`hidden shrink-0 gap-2 md:flex ${grid ? "xl:hidden" : ""}`}>
          <button type="button" className={btn} aria-label={`Previous ${label}`} aria-controls={id} disabled={atStart} onClick={() => go(-1)}>
            <ChevronLeft aria-hidden="true" className="size-5" strokeWidth={1.5} />
          </button>
          <button type="button" className={btn} aria-label={`Next ${label}`} aria-controls={id} disabled={atEnd} onClick={() => go(1)}>
            <ChevronRight aria-hidden="true" className="size-5" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <ul
        id={id}
        ref={row}
        tabIndex={0}
        aria-label={`${label}, scroll sideways for more`}
        data-start={atStart || undefined}
        data-end={atEnd || undefined}
        className={`carousel-row no-scrollbar head-gap flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-[var(--gutter)] pb-2 [scroll-padding-inline:var(--gutter)] ${
          grid ? "xl:mx-auto xl:grid xl:max-w-[calc(1176px+2*var(--gutter))] xl:grid-cols-4 xl:gap-5 xl:overflow-visible" : ""
        }`}
        style={{ scrollTimeline: `--${id} x` } as React.CSSProperties}
      >
        {children}
      </ul>

      <div aria-hidden="true" className={`container-x mt-5 ${grid ? "xl:hidden" : ""}`}>
        <div className="carousel-track h-[3px] overflow-hidden rounded-full bg-line">
          <div className="carousel-bar h-full w-full origin-left rounded-full bg-brick" style={{ animationTimeline: `--${id}` } as React.CSSProperties} />
        </div>
      </div>
    </div>
  );
}
