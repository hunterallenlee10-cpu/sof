import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import PlanButton from "../PlanButton";
import Pic from "../ui/Pic";
import SectionHeading from "../ui/SectionHeading";
import { PHOTOS, type Photo } from "@/lib/photos";

function Tile({
  photo,
  kicker,
  title,
  copy,
  action,
  className,
  frame,
  sizes,
  big = false,
  strip = false,
}: {
  photo: Photo;
  kicker: string;
  title: string;
  copy: string;
  action: ReactNode;
  className: string;
  frame: string;
  sizes: string;
  big?: boolean;
  /** Wide and short: photo left, words right (tablet and up). */
  strip?: boolean;
}) {
  return (
    <article className={`board lift group flex flex-col overflow-hidden rounded-[8px] ${strip ? "md:flex-row" : ""} ${className}`}>
      <Pic photo={photo} sizes={sizes} zoom className={`rounded-none ${frame}`} />
      <div
        className={`flex flex-col gap-4 border-t border-line ${big ? "" : "flex-1"} ${
          big
            ? "p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8"
            : strip
              ? "p-5 sm:p-6 md:flex-row md:items-center md:justify-between md:border-t-0 md:border-l md:px-8"
              : "justify-between p-5 sm:p-6"
        }`}
      >
        <div>
          <p className="text-[0.8125rem] font-semibold tracking-[0.12em] text-muted uppercase">{kicker}</p>
          <h3 className={`mt-1.5 font-bold ${big ? "text-[1.875rem] leading-[1.05] sm:text-[2.5rem]" : "t-h3"}`}>{title}</h3>
          <p className={`mt-2 text-ink/80 ${big ? "max-w-[30rem] text-[1.0625rem]" : ""}`}>{copy}</p>
        </div>
        <div className="shrink-0">{action}</div>
      </div>
    </article>
  );
}

export default function UnderOneRoof() {
  return (
    <section aria-labelledby="roof-title" className="section-y pt-[calc(var(--space-section)*0.6)]">
      <div className="container-x">
        <SectionHeading
          id="roof-title"
          eyebrow="Under one roof"
          title="Shop, eat, sip, stay."
          intro="Gifts, lunch and a pint, all behind one door on Duke Street."
        />

        <div className="head-gap grid gap-4 md:grid-cols-6 lg:grid-cols-12 lg:gap-5">
          <Tile
            big
            photo={PHOTOS.booth}
            kicker="Two floors of makers"
            title="Shop 90+ local makers"
            copy="Booths built like little cottages, packed with things you will not find at the mall."
            action={
              <a href="#gift-finder" className="btn btn-primary">
                Find a gift <ArrowRight aria-hidden="true" className="nudge size-4" strokeWidth={1.75} />
              </a>
            }
            className="md:col-span-6 lg:col-span-7 lg:row-span-2"
            frame="aspect-[4/3] md:aspect-[16/9] lg:aspect-auto lg:min-h-[300px] lg:flex-1"
            sizes="(min-width: 1280px) 680px, (min-width: 1024px) 56vw, 100vw"
          />
          <Tile
            photo={PHOTOS.sandwich}
            kicker="Inside"
            title="Lunch and coffee"
            copy="Botanic Deli and Cafe, Bowl 29 and Juice Buzz, right inside."
            action={
              <PlanButton prefill={{ reasons: ["lunch"] }} className="link-arrow">
                Plan lunch here <ArrowRight aria-hidden="true" className="nudge size-4" strokeWidth={1.75} />
              </PlanButton>
            }
            className="md:col-span-3 lg:col-span-5"
            frame="aspect-[16/9]"
            sizes="(min-width: 1280px) 480px, (min-width: 768px) 48vw, 100vw"
          />
          <Tile
            photo={PHOTOS.beerGardenYard}
            kicker="Out back"
            title="Stay for the evening"
            copy="Brudergarten pours 20 taps, till 1 AM on Fridays and Saturdays."
            action={
              <a href="#brudergarten" className="link-arrow">
                See the beer garden <ArrowRight aria-hidden="true" className="nudge size-4" strokeWidth={1.75} />
              </a>
            }
            className="md:col-span-3 lg:col-span-5"
            frame="aspect-[16/9]"
            sizes="(min-width: 1280px) 480px, (min-width: 768px) 48vw, 100vw"
          />
          <Tile
            strip
            photo={PHOTOS.barber}
            kicker="While you are here"
            title="Services too"
            copy="A barber, a tattoo studio, music lessons and reflexology."
            action={
              <a href="#services" className="link-arrow">
                See services <ArrowRight aria-hidden="true" className="nudge size-4" strokeWidth={1.75} />
              </a>
            }
            className="md:col-span-6 lg:col-span-12"
            frame="aspect-[16/7] md:aspect-auto md:min-h-[200px] md:w-[46%] md:flex-none"
            sizes="(min-width: 1280px) 560px, (min-width: 768px) 46vw, 100vw"
          />
        </div>
      </div>
    </section>
  );
}
