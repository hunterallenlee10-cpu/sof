"use client";

import { useState } from "react";
import { Map as MapIcon, Navigation } from "lucide-react";
import Pic from "./ui/Pic";
import { ADDRESS_LINE, MAPS_EMBED_URL, MAPS_URL } from "@/lib/business";
import { PHOTOS } from "@/lib/photos";

/**
 * Directions without the cost of a map on first load: the storefront photo holds the frame, and Google's map
 * (about 1 MB of third-party script) loads only when someone asks for it.
 */
export default function MapCard({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  const [map, setMap] = useState(false);
  return (
    <div className={`overflow-hidden rounded-[10px] border ${dark ? "border-chalk/15" : "border-line bg-paper"} ${className}`}>
      <div className="relative aspect-[16/10] bg-board sm:aspect-[16/9]">
        {map ? (
          <iframe
            title={`Map: Shepherd's Old Field Market, ${ADDRESS_LINE}`}
            src={MAPS_EMBED_URL}
            className="absolute inset-0 size-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <>
            <Pic photo={PHOTOS.storefront} sizes="(min-width: 1024px) 560px, 100vw" className="absolute inset-0 rounded-none" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
            <button
              type="button"
              onClick={() => setMap(true)}
              className="btn btn-cream absolute bottom-4 left-4 shadow-lift"
            >
              <MapIcon aria-hidden="true" className="size-4" strokeWidth={1.5} />
              Show the map
            </button>
          </>
        )}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 p-4 sm:p-5">
        <p className={`font-semibold ${dark ? "text-chalk" : ""}`}>{ADDRESS_LINE}</p>
        <a href={MAPS_URL} target="_blank" rel="noopener" className="btn btn-primary">
          <Navigation aria-hidden="true" className="size-4" strokeWidth={1.5} />
          Get directions
          <span className="sr-only">(opens Google Maps in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
