import { ArrowUpRight, Beer, Martini, Mic, Trophy } from "lucide-react";
import PlanButton from "../PlanButton";
import BruOpenPill from "../live/BruOpenPill";
import Pic from "../ui/Pic";
import { StringLights } from "../ui/Accents";
import { BrudergartenHours } from "../HoursTable";
import { BUSINESS } from "@/lib/business";
import { PHOTOS } from "@/lib/photos";

// Only what the market says about Brudergarten. No prices, no beer names.
const COASTERS = [
  { icon: Beer, big: "20", small: "taps of local craft beer" },
  { icon: Beer, big: "Flights", small: "taste a few side by side" },
  { icon: Martini, big: "Smoked Chai", small: "Old Fashioned, and more cocktails" },
  { icon: Trophy, big: "Yard games", small: "Snookball, Extreme Jenga, cornhole" },
] as const;

export default function Brudergarten({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  const H = headingAs;
  const Sub = headingAs === "h1" ? "h2" : "h3";
  return (
    <section
      id="brudergarten"
      aria-labelledby="bru-title"
      className="on-dark cv relative isolate overflow-hidden bg-night pt-[calc(var(--space-section)+1.5rem)] pb-[var(--space-section)] text-chalk"
    >
      {/* night sky: a warm glow behind the lights, then the wire itself */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(60%_80%_at_50%_0%,rgba(242,169,59,0.16),transparent_70%)]"
      />
      <StringLights className="absolute inset-x-0 top-0 h-[64px] w-full sm:h-[80px]" />

      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-end lg:gap-14">
          <div>
            <p className="eyebrow !text-amber">Out back, Your Favorite Hangout!</p>
            <H id="bru-title" className="t-display mt-3 text-chalk">
              Brudergarten
            </H>
          </div>
          <div>
            <p className="t-lead text-chalk/85">
              The beer garden behind the market: local craft beer, wine and cocktails, and a turf yard to play in. Grab a seat at a
              picnic table and stay for the evening.
            </p>
            <div className="mt-5">
              <BruOpenPill />
            </div>
          </div>
        </div>

        {/* Coasters: the facts, set like beer mats on the bar */}
        <ul className="head-gap grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {COASTERS.map((c, i) => (
            <li
              key={c.big}
              className="relative flex min-h-[150px] flex-col justify-between rounded-[18px] border border-chalk/15 bg-night-2 p-4 shadow-[inset_0_0_0_6px_rgba(239,230,211,0.03)] transition-transform duration-300 ease-[var(--ease-settle)] hover:-rotate-1 sm:p-5"
              style={{ rotate: `${[-1.2, 0.8, -0.6, 1.1][i]}deg` }}
            >
              <c.icon aria-hidden="true" className="size-5 text-amber" strokeWidth={1.5} />
              <p>
                <span className="block font-display text-[1.625rem] leading-[1.05] font-bold text-chalk sm:text-[1.875rem]">{c.big}</span>
                <span className="mt-1 block text-[0.9375rem] text-chalk/75">{c.small}</span>
              </p>
            </li>
          ))}
        </ul>

        {/* Photos on a fixed grid: one tall, four square */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-8 lg:grid-cols-4 lg:grid-rows-2">
          <Pic
            photo={PHOTOS.taps}
            zoom
            sizes="(min-width: 1024px) 590px, 100vw"
            className="col-span-2 aspect-[4/3] lg:row-span-2 lg:aspect-auto"
          />
          <Pic photo={PHOTOS.snookball} zoom sizes="(min-width: 1024px) 290px, 50vw" className="aspect-square" />
          <Pic photo={PHOTOS.flight} zoom sizes="(min-width: 1024px) 290px, 50vw" className="aspect-square" />
          <Pic photo={PHOTOS.pretzel} zoom sizes="(min-width: 1024px) 290px, 50vw" className="aspect-square" />
          <Pic photo={PHOTOS.cocktail} zoom sizes="(min-width: 1024px) 290px, 50vw" className="aspect-square" />
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-[1fr_1fr_1.1fr] lg:gap-8">
          <div className="rounded-[8px] border border-chalk/15 p-5 sm:p-6">
            <Sub className="t-h3 text-chalk">Beer garden hours</Sub>
            <BrudergartenHours className="mt-3" />
          </div>

          {/* The chalkboard */}
          <div className="relative overflow-hidden rounded-[8px] border-[6px] border-[#5a3d27] bg-[#1d2420] p-5 shadow-[inset_0_0_40px_rgba(0,0,0,0.45)] sm:p-6">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-30" style={{ backgroundImage: "var(--grain)" }} />
            <Sub className="relative font-display text-[1.5rem] font-bold text-chalk">Every week</Sub>
            <ul className="relative mt-4 space-y-4">
              <li className="flex gap-3">
                <Trophy aria-hidden="true" className="mt-1 size-5 shrink-0 text-amber" strokeWidth={1.5} />
                <span>
                  <span className="block font-semibold text-chalk">Wednesday trivia</span>
                  <span className="block text-chalk/80">7 to 9 PM, indoors. Teams of 2 to 6.</span>
                </span>
              </li>
              <li className="flex gap-3">
                <Mic aria-hidden="true" className="mt-1 size-5 shrink-0 text-amber" strokeWidth={1.5} />
                <span>
                  <span className="block font-semibold text-chalk">Thursday karaoke</span>
                  <span className="block text-chalk/80">Pick a song, grab the mic.</span>
                </span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-6 md:col-span-2 lg:col-span-1">
            <p className="text-chalk/80">
              Bringing a group? Ask about hosting a private event at Brudergarten.
            </p>
            <div>
              <div className="flex flex-wrap gap-3">
                <PlanButton prefill={{ reasons: ["drinks"] }} className="btn btn-amber" />
                <PlanButton prefill={{ reasons: ["event"] }} className="btn btn-ghost-light">
                  Book a private event
                </PlanButton>
              </div>
              <a href={BUSINESS.brudergarten} target="_blank" rel="noopener" className="link-u mt-4 inline-flex min-h-11 items-center gap-1.5 font-semibold text-chalk">
                Brudergarten&apos;s full menu <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.5} />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
