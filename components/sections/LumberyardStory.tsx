import Pic from "../ui/Pic";
import { Stamp } from "../ui/Accents";
import { BUSINESS } from "@/lib/business";
import { PHOTOS } from "@/lib/photos";

// Only what the market has said about itself. No invented dates beyond 2018.
const TIMELINE = [
  { when: "Before", what: "Leonardtown Building Supply", detail: "A working lumberyard on Duke Street, then empty for years." },
  { when: String(BUSINESS.opened), what: "Shepherd's Old Field Market opens", detail: "The brick floors, tin roofs and rough-sawn walls stay just as they were." },
  { when: "Today", what: `${BUSINESS.shopCount} local businesses`, detail: `Two floors and ${BUSINESS.squareFeet} sq ft of cottage booths, with Brudergarten out back.` },
];

export default function LumberyardStory({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  const H = headingAs;
  return (
    <section id="story" aria-labelledby="story-title" className="section-y border-t border-line bg-board/45 cv">
      <div className="container-x grid items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div className="relative mx-auto w-full max-w-[500px] lg:sticky lg:top-24">
          <figure className="polaroid -rotate-[1.5deg]">
            <Pic photo={PHOTOS.atrium} sizes="(min-width: 1024px) 480px, 90vw" ratio="4 / 5" className="rounded-[2px]" />
            <figcaption className="px-1 pt-2.5 font-display text-[1.0625rem] font-semibold">Two floors under one roof on Duke Street</figcaption>
          </figure>
          <Stamp id="story-stamp" className="absolute -top-8 -right-3 size-[104px] rotate-[10deg] text-brick/85 sm:-right-8 sm:size-[120px]" />
        </div>

        <div>
          <p className="eyebrow mb-4">Our story</p>
          <H id="story-title" className="t-h2">
            A lumberyard, reborn.
          </H>
          <p className="t-lead measure mt-5 text-ink/85">
            For years the old Leonardtown Building Supply sat empty on Duke Street. In {BUSINESS.opened} it opened again as
            Shepherd&apos;s Old Field Market, with the brick floors and rough-sawn walls kept just as they were. Today it is home to
            over 90 local businesses on two floors.
          </p>

          <figure className="relative mt-10 max-w-[36rem] pl-8">
            <span aria-hidden="true" className="absolute -top-6 left-0 font-display text-[5.5rem] leading-none text-brick/25">
              &ldquo;
            </span>
            <blockquote>
              <p className="font-display text-[1.625rem] leading-[1.2] font-semibold text-ink sm:text-[2rem]">
                Grassroots local commerce, and historical place attachment.
              </p>
            </blockquote>
            <figcaption className="mt-3 text-[0.9375rem] text-muted">The market, describing itself on Facebook</figcaption>
          </figure>

          <ol className="mt-12 grid gap-0 border-l-2 border-line">
            {TIMELINE.map((t, i) => (
              <li key={t.when} className="relative pb-8 pl-7 last:pb-0">
                <span
                  aria-hidden="true"
                  className={`absolute top-1.5 -left-[9px] size-4 rounded-full border-2 ${i === 1 ? "border-brick bg-brick" : "border-line bg-cream"}`}
                />
                <p className="font-display text-[1.25rem] leading-none font-bold text-brick">{t.when}</p>
                <p className="mt-2 text-[1.125rem] font-semibold">{t.what}</p>
                <p className="mt-1 text-ink/80">{t.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
