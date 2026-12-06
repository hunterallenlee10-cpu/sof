import Image from "next/image";
import { Navigation } from "lucide-react";
import PlanButton from "../PlanButton";
import LiveText from "../live/LiveText";
import { Squiggle, Stamp } from "../ui/Accents";
import { MAPS_URL } from "@/lib/business";
import { PHOTOS } from "@/lib/photos";

const { storefront, atrium, flight } = PHOTOS;

/** The kraft tag hanging from the storefront photo by brick twine. Swings once on load, sways on hover. */
function HangTag() {
  return (
    <div className="tag-hover absolute top-0 right-[5%] z-20 w-[146px] sm:right-[4%] sm:w-[190px]">
      {/* nail: fixed to the photo, it does not swing */}
      <span aria-hidden="true" className="absolute top-[-4px] left-[70%] z-10 size-2 -translate-x-1/2 rounded-full bg-ink shadow-[0_1px_0_rgba(255,255,255,0.4)]" />
      <div className="tag-swing" style={{ ["--nail-x" as string]: "70%" }}>
        <div className="tag-sway relative pt-[34px] sm:pt-[42px]" style={{ ["--nail-x" as string]: "70%" }}>
          <svg aria-hidden="true" className="absolute top-0 left-0 h-[38px] w-full overflow-visible sm:h-[46px]" preserveAspectRatio="none" viewBox="0 0 100 40">
            <path d="M70 0 C 60 14, 34 22, 20 40" fill="none" stroke="#9E3B2B" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
            <path d="M70 0 C 64 16, 42 26, 24 40" fill="none" stroke="#9E3B2B" strokeWidth="1" vectorEffect="non-scaling-stroke" opacity="0.6" />
          </svg>
          <div className="tag h-[80px] px-3 pt-4 pb-1.5 sm:h-[120px] sm:px-4 sm:pt-6">
            <span className="tag-hole top-[8px] left-[14px] sm:top-[10px] sm:left-[18px]" aria-hidden="true" />
            <p className="flex h-full flex-col justify-center">
              <span className="sr-only">Market hours right now: </span>
              <span className="flex items-center gap-1.5">
                <span aria-hidden="true" className="dot-live dot-market size-2 shrink-0 rounded-full bg-brick" />
                <LiveText
                  k="mh"
                  fallback="Open Tue to Sun"
                  className="font-display text-[1.125rem] leading-[1.05] font-bold tracking-[0.02em] whitespace-nowrap uppercase sm:text-[1.5rem]"
                />
              </span>
              <LiveText k="md" fallback="Closed Mondays" className="mt-1 block text-[0.8125rem] leading-snug font-medium sm:text-[0.9375rem]" />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

const STATS: { n?: number; big: string; small: string }[] = [
  { n: 90, big: "+", small: "local shops" },
  { n: 2, big: " floors", small: "9,000 sq ft of booths" },
  { n: 20, big: " taps", small: "at Brudergarten out back" },
  { big: "2018", small: "a lumberyard, reborn" },
];

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="container-x grid items-center gap-x-12 gap-y-8 pt-5 pb-[calc(var(--space-section)*0.7)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:pt-12 lg:pb-[calc(var(--space-section)*0.8)]">
        {/* Collage. On phones it sits above the headline. */}
        <div className="relative order-1 lg:order-2">
          <div className="relative mx-auto max-w-[640px] pb-[27%] lg:mr-0 lg:pb-[30%]">
            <figure
              className="polaroid settle relative z-10 ml-auto w-[96%] p-[5px] sm:p-2"
              style={{ ["--r0" as string]: "-4deg", ["--r1" as string]: "-1.5deg", ["--dy" as string]: "14px" }}
            >
              <Image
                src={storefront.src}
                alt={storefront.alt}
                preload
                fetchPriority="high"
                placeholder="blur"
                sizes="(min-width: 1280px) 600px, (min-width: 1024px) 48vw, (min-width: 680px) 600px, calc(100vw - 48px)"
                className="block h-auto w-full rounded-[3px]"
              />
              <HangTag />
            </figure>

            <figure
              className="polaroid settle-fade absolute bottom-0 left-0 z-20 w-[38%] p-[4px] sm:p-1.5"
              style={{ ["--r0" as string]: "8deg", ["--r1" as string]: "2.5deg", ["--dx" as string]: "-18px", ["--dy" as string]: "30px", ["--delay" as string]: "220ms" }}
            >
              <Image src={atrium.src} alt={atrium.alt} placeholder="blur" sizes="(min-width: 1024px) 240px, 36vw" className="block aspect-[4/5] h-auto w-full rounded-[3px] object-cover" style={{ objectPosition: atrium.pos }} />
              <figcaption className="px-1 pt-1 pb-0.5 text-[0.6875rem] leading-tight font-medium text-muted sm:text-[0.8125rem]">Two floors inside</figcaption>
            </figure>

            <figure
              className="polaroid settle-fade absolute right-[3%] bottom-[4%] z-20 w-[33%] p-[4px] sm:p-1.5"
              style={{ ["--r0" as string]: "-9deg", ["--r1" as string]: "-3deg", ["--dx" as string]: "20px", ["--dy" as string]: "34px", ["--delay" as string]: "380ms" }}
            >
              <Image src={flight.src} alt={flight.alt} placeholder="blur" sizes="(min-width: 1024px) 210px, 32vw" className="block aspect-square h-auto w-full rounded-[3px] object-cover" />
              <figcaption className="px-1 pt-1 pb-0.5 text-[0.6875rem] leading-tight font-medium text-muted sm:text-[0.8125rem]">Brudergarten, out back</figcaption>
            </figure>

            <Stamp id="hero-stamp" className="settle-fade absolute bottom-[19%] left-[41%] z-30 w-[19%] max-w-[112px] -rotate-12 text-brick/85" />
          </div>
        </div>

        {/* Words */}
        <div className="order-2 flex flex-col lg:order-1">
          <h1 id="hero-title" className="flex flex-col">
            <span className="eyebrow mb-4 font-sans leading-snug lg:mb-6">Gift shop and makers market in Leonardtown, MD</span>
            <span className="t-display">
              Over 90 local shops.
              <br />
              <span className="relative inline-block text-brick">
                One front door.
                <Squiggle className="-bottom-2 h-3 text-mustard sm:-bottom-3 sm:h-4" />
              </span>
            </span>
          </h1>

          <p className="t-lead mt-7 text-ink/85 lg:mt-8">
            Gifts, home décor, sweets and handmade finds on two floors of the old Leonardtown lumberyard, plus a café and a beer garden.
            Something new every time you visit.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <PlanButton className="btn btn-primary max-sm:flex-1" />
            <a href={MAPS_URL} target="_blank" rel="noopener" className="btn btn-ghost max-sm:flex-1">
              <Navigation aria-hidden="true" className="size-4" strokeWidth={1.5} />
              Get directions
            </a>
          </div>

          <dl className="mt-9 grid grid-cols-2 border-t border-line sm:grid-cols-4 lg:mt-12">
            {STATS.map((s, i) => (
              <div
                key={s.small}
                className={`flex flex-col-reverse border-b border-line py-4 pr-3 sm:border-b-0 ${i % 2 === 1 ? "border-l pl-4" : ""} sm:pl-4 ${i > 0 ? "sm:border-l" : "sm:pl-0"}`}
              >
                <dt className="mt-1.5 text-[0.875rem] leading-snug text-muted">{s.small}</dt>
                <dd className="font-display text-[1.625rem] leading-none font-bold whitespace-nowrap text-brick tabular-nums sm:text-[1.75rem]">
                  {s.n !== undefined ? (
                    <>
                      <span className="count" aria-hidden="true" style={{ ["--to" as string]: s.n }} />
                      <span className="sr-only">{s.n}</span>
                    </>
                  ) : null}
                  {s.big}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
