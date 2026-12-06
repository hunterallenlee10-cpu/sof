import Image from "next/image";
import { Sparkles } from "lucide-react";
import DesignedTile from "../ui/DesignedTile";
import { GIFT_CATEGORIES } from "@/lib/giftFinder";
import { PHOTOS } from "@/lib/photos";

/**
 * Every category's photo is stacked in the panel. The chosen one crossfades in and settles from a slight
 * zoom, so a switch reads as a camera move rather than a cut. Stacking means the next photo is already
 * loaded when the visitor (or the auto-cycle) switches. The stack mounts once the section is ~600px away;
 * until then the first photo's blur placeholder holds the frame, so it is never an empty box.
 * Off-stage layers are aria-hidden; every image keeps its real alt text.
 */
export default function GiftPhotoPanel({ selected, near }: { selected: string; near: boolean }) {
  return (
    <div className="relative aspect-[5/4] overflow-hidden rounded-[8px] border border-line bg-board shadow-board lg:aspect-auto lg:h-full lg:min-h-[500px]">
      {GIFT_CATEGORIES.map((c, i) => {
        const on = c.key === selected;
        if (!near && !on) return null;
        const [main, second] = c.photos;
        return (
          <div
            key={c.key}
            aria-hidden={!on}
            className={`absolute inset-0 transition-[opacity,transform] duration-500 ease-[var(--ease-out)] ${
              on ? "scale-100 opacity-100" : "pointer-events-none scale-[1.04] opacity-0"
            }`}
          >
            {main ? (
              <>
                <Image
                  src={PHOTOS[main.key].src}
                  alt={PHOTOS[main.key].alt}
                  fill
                  sizes="(min-width: 1280px) 680px, (min-width: 1024px) 56vw, 100vw"
                  placeholder="blur"
                  loading={i === 0 ? "eager" : "lazy"}
                  className="object-cover"
                  style={{ objectPosition: PHOTOS[main.key].pos }}
                />
                {second && (
                  <figure
                    className={`polaroid absolute right-3 bottom-3 w-[36%] rotate-[2.5deg] transition-transform delay-150 duration-500 ease-[var(--ease-settle)] sm:right-5 sm:bottom-5 sm:w-[30%] ${
                      on ? "translate-y-0" : "translate-y-6"
                    }`}
                  >
                    <div className="relative aspect-square overflow-hidden rounded-[2px] bg-board">
                      <Image
                        src={PHOTOS[second.key].src}
                        alt={PHOTOS[second.key].alt}
                        fill
                        sizes="(min-width: 1024px) 210px, 36vw"
                        placeholder="blur"
                        className="object-cover"
                        style={{ objectPosition: PHOTOS[second.key].pos }}
                      />
                    </div>
                    <figcaption className="px-0.5 pt-1.5 text-[0.75rem] leading-tight font-medium sm:text-[0.8125rem]">{second.caption}</figcaption>
                  </figure>
                )}
                <p className="absolute bottom-3 left-3 max-w-[56%] rounded-[4px] bg-cream/95 px-2.5 py-1 text-[0.875rem] font-medium sm:bottom-5 sm:left-5">
                  {main.caption}
                </p>
              </>
            ) : (
              <DesignedTile name={c.label} line={c.line} icon={Sparkles} tone="brick" size="lg" className="rounded-none" />
            )}
          </div>
        );
      })}
    </div>
  );
}
