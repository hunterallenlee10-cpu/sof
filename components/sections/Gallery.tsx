"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Expand } from "lucide-react";
import Lightbox from "./Lightbox";
import SectionHeading from "../ui/SectionHeading";
import { GALLERY, GALLERY_FILTERS, type GalleryFilter } from "@/lib/gallery";
import { PHOTOS } from "@/lib/photos";

/** Run a DOM update inside a View Transition where the browser has them and the visitor allows motion. */
export function withTransition(update: () => void, finished?: () => void) {
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } };
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!doc.startViewTransition || still) {
    update();
    finished?.();
    return;
  }
  doc.startViewTransition(() => flushSync(update)).finished.finally(() => finished?.());
}

export default function Gallery() {
  const [filter, setFilter] = useState<GalleryFilter>("All");
  const [open, setOpen] = useState<number | null>(null);
  // Phones show the first 8 photos, then a "Show all" button. Tablets and up show everything.
  const [all, setAll] = useState(false);
  const PREVIEW = 8;
  const listRef = useRef<HTMLUListElement>(null);
  const items = filter === "All" ? GALLERY : GALLERY.filter((g) => g.tags.includes(filter));

  const thumb = (key: string) => listRef.current?.querySelector<HTMLElement>(`[data-thumb="${key}"]`) ?? null;

  const openAt = (i: number) => {
    const el = thumb(items[i].key);
    if (el) el.style.viewTransitionName = "lightbox-photo";
    withTransition(() => {
      if (el) el.style.viewTransitionName = "";
      setOpen(i);
    });
  };

  const close = () => {
    const key = open === null ? null : items[open].key;
    const el = key ? thumb(key) : null;
    withTransition(
      () => {
        setOpen(null);
        if (el) el.style.viewTransitionName = "lightbox-photo";
      },
      () => {
        if (el) el.style.viewTransitionName = "";
        el?.closest("button")?.focus();
      },
    );
  };

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section-y border-t border-line cv">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="gallery-title" eyebrow="Inside the market" title="Brick floors, tin roofs, good finds." />
          <div role="group" aria-label="Filter photos" className="flex flex-wrap gap-2 lg:justify-end">
            {GALLERY_FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                className="chip"
                aria-pressed={filter === f}
                onClick={() => {
                  if (f === filter) return;
                  withTransition(() => {
                    setFilter(f);
                    setAll(false);
                  });
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {filter === "All" ? `Showing all ${items.length} photos` : `Showing ${items.length} ${filter} photos`}
        </p>

        {/* A fixed grid: every tile is the same shape, so filtering never shifts the page under the reader. */}
        <ul ref={listRef} className="head-gap grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {items.map((g, i) => {
            const p = PHOTOS[g.key];
            return (
              <li
                key={g.key}
                className={!all && i >= PREVIEW ? "max-md:hidden" : ""}
                style={{ viewTransitionName: `g-${g.key}` }}
              >
                <button
                  type="button"
                  className="lift group block w-full overflow-hidden rounded-[8px] border border-line bg-paper text-left"
                  aria-label={`Open photo: ${g.caption}`}
                  onClick={() => openAt(i)}
                >
                  <div data-thumb={g.key} className="zoom-frame relative aspect-[4/5] bg-board">
                    <Image
                      src={p.src}
                      alt={p.alt}
                      fill
                      placeholder="blur"
                      sizes="(min-width: 1280px) 290px, (min-width: 1024px) 24vw, (min-width: 768px) 32vw, 50vw"
                      className="object-cover"
                      style={{ objectPosition: p.pos }}
                    />
                  </div>
                  <span className="flex min-h-11 items-center justify-between gap-2 px-3 py-2 text-[0.875rem] leading-snug font-medium">
                    {g.caption}
                    <Expand aria-hidden="true" className="hidden size-4 shrink-0 text-muted transition-colors group-hover:text-brick sm:block" strokeWidth={1.5} />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        {!all && items.length > PREVIEW && (
          <button
            type="button"
            className="btn btn-ghost mt-4 w-full md:hidden"
            onClick={() => {
              flushSync(() => setAll(true));
              listRef.current?.querySelectorAll<HTMLButtonElement>("button")[PREVIEW]?.focus();
            }}
          >
            Show all {items.length} photos
          </button>
        )}
      </div>
      {open !== null && <Lightbox items={items} index={open} onIndex={(i) => withTransition(() => setOpen(i))} onClose={close} />}
    </section>
  );
}
