import { ArrowRight, Citrus } from "lucide-react";
import PlanButton from "../PlanButton";
import Pic from "../ui/Pic";
import DesignedTile from "../ui/DesignedTile";
import SectionHeading from "../ui/SectionHeading";
import { BOTANIC_ORDER_URL } from "@/lib/business";
import { PHOTOS } from "@/lib/photos";

/** A small kitchen card: square image left, words right. Same size for every kitchen. */
function Kitchen({ media, name, copy, children, as: H = "h3" }: { media: React.ReactNode; name: string; copy: string; children?: React.ReactNode; as?: "h2" | "h3" }) {
  return (
    <article className="board lift group grid grid-cols-[minmax(0,5fr)_minmax(0,6fr)] items-center gap-5 rounded-[8px] p-3.5 sm:p-4">
      <div className="aspect-square">{media}</div>
      <div className="pr-1">
        <H className="t-h3">{name}</H>
        <p className="mt-1.5 text-ink/85">{copy}</p>
        {children}
      </div>
    </article>
  );
}

export default function EatAndDrink({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  const Sub = headingAs === "h1" ? "h2" : "h3";
  return (
    <section id="eat-and-drink" aria-labelledby="eat-title" className="section-y border-t border-line cv">
      <div className="container-x">
        <SectionHeading
          as={headingAs}
          id="eat-title"
          eyebrow="Eat and drink"
          title="Hungry? Stay a while."
          intro="Lunch, coffee and juice inside, and a beer garden out back."
        />

        <div className="head-gap grid gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-6">
          {/* Botanic: the main kitchen, so the biggest card */}
          <article className="board group rounded-[8px] p-3.5 sm:p-5">
            <div className="grid grid-cols-3 grid-rows-2 gap-2.5 sm:gap-3">
              <Pic
                photo={PHOTOS.sandwich}
                zoom
                sizes="(min-width: 1280px) 440px, (min-width: 1024px) 38vw, 64vw"
                className="col-span-2 row-span-2 aspect-square"
              />
              <Pic photo={PHOTOS.soup} zoom sizes="(min-width: 1024px) 220px, 32vw" className="aspect-square" />
              <Pic photo={PHOTOS.salad} zoom sizes="(min-width: 1024px) 220px, 32vw" className="aspect-square" />
            </div>
            <div className="mt-5 flex flex-col gap-4 px-1 pb-1 sm:mt-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[0.8125rem] font-semibold tracking-[0.12em] text-muted uppercase">Inside, ground floor</p>
                <Sub className="mt-1 text-[1.875rem] leading-[1.05] font-bold sm:text-[2.125rem]">Botanic Deli and Cafe</Sub>
                <p className="mt-2 max-w-[32rem] text-[1.0625rem] text-ink/85">
                  Fresh salads, handcrafted sandwiches and seasonal soups, with vegetarian and vegan options.
                </p>
              </div>
              {BOTANIC_ORDER_URL ? (
                <a href={BOTANIC_ORDER_URL} target="_blank" rel="noopener" className="btn btn-ghost shrink-0">
                  Order from Botanic
                </a>
              ) : (
                <PlanButton prefill={{ reasons: ["lunch"] }} className="btn btn-ghost shrink-0">
                  Plan lunch at Botanic
                </PlanButton>
              )}
            </div>
          </article>

          <div className="grid content-start gap-5 sm:grid-cols-2 lg:grid-cols-1 lg:gap-6">
            <Kitchen
              as={Sub}
              name="Bowl 29"
              copy="Fusion bowls, made to order."
              media={
                // Not yet confirmed as a Bowl 29 dish, so it is captioned generically (Needs from owner).
                <figure className="relative h-full">
                  <Pic photo={PHOTOS.bowl} zoom sizes="(min-width: 1024px) 200px, (min-width: 640px) 22vw, 40vw" className="h-full" />
                  <figcaption className="absolute bottom-1.5 left-1.5 rounded-[3px] bg-cream/95 px-1.5 py-0.5 text-[0.6875rem] leading-tight font-medium">
                    From the market&apos;s kitchens
                  </figcaption>
                </figure>
              }
            >
              <PlanButton prefill={{ reasons: ["lunch"] }} className="link-arrow mt-3">
                Plan lunch <ArrowRight aria-hidden="true" className="nudge size-4" strokeWidth={1.75} />
              </PlanButton>
            </Kitchen>

            <Kitchen
              as={Sub}
              name="Juice Buzz"
              copy="Juice, right inside the market."
              media={<DesignedTile name="Juice Buzz" icon={Citrus} tone="mustard" size="sm" />}
            >
              <PlanButton prefill={{ reasons: ["lunch"] }} className="link-arrow mt-3">
                Add to my visit <ArrowRight aria-hidden="true" className="nudge size-4" strokeWidth={1.75} />
              </PlanButton>
            </Kitchen>

            <a
              href="#brudergarten"
              className="group flex items-center justify-between gap-4 rounded-[8px] bg-night px-5 py-4 text-chalk transition-colors hover:bg-night-2 sm:col-span-2 lg:col-span-1"
            >
              <span>
                <span className="block text-[0.8125rem] font-semibold tracking-[0.12em] text-amber uppercase">Out back</span>
                <span className="mt-0.5 block font-display text-[1.375rem] font-bold">Brudergarten: 20 taps</span>
              </span>
              <ArrowRight aria-hidden="true" className="nudge size-5 shrink-0 text-amber" strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
