import Image from "next/image";
import PlanButton from "../PlanButton";
import OpenNowPill from "../live/OpenNowPill";
import { BUSINESS } from "@/lib/business";
import { PHOTOS } from "@/lib/photos";

/** One action. A scrim from ink to clear keeps every word above 4.5:1 whatever the photo does behind it. */
export default function FinalCta() {
  const p = PHOTOS.storefront;
  return (
    <section aria-labelledby="final-title" className="section-y pt-0 cv">
      <div className="container-x">
        <div className="on-dark relative isolate overflow-hidden rounded-[12px] bg-ink text-cream">
          <Image
            src={p.src}
            alt={p.alt}
            fill
            placeholder="blur"
            sizes="(min-width: 1280px) 1176px, 100vw"
            className="-z-20 object-cover"
            style={{ objectPosition: "50% 42%" }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(21,16,12,0.95)_0%,rgba(21,16,12,0.9)_55%,rgba(21,16,12,0.55)_80%,rgba(21,16,12,0.25)_100%)] md:bg-[linear-gradient(to_right,rgba(21,16,12,0.92)_0%,rgba(21,16,12,0.78)_42%,rgba(21,16,12,0.25)_75%,rgba(21,16,12,0.05)_100%)]"
          />
          <div className="flex min-h-[460px] flex-col justify-end px-6 py-10 sm:px-10 sm:py-14 md:min-h-[520px] md:max-w-[42rem] md:justify-center lg:px-14">
            <p className="eyebrow mb-4 !text-amber">22725 Duke Street, Leonardtown</p>
            <h2 id="final-title" className="t-display text-cream">
              Come find something new.
            </h2>
            <div className="mt-5">
              <OpenNowPill tone="dark" />
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <PlanButton className="btn btn-amber" />
              <a href={BUSINESS.phoneHref} className="link-u inline-flex min-h-11 items-center font-semibold text-cream">
                or call {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
