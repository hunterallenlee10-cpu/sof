import PlanButton from "../PlanButton";
import Pic from "../ui/Pic";
import { HandArrow } from "../ui/Accents";
import { BUSINESS } from "@/lib/business";
import { PHOTOS } from "@/lib/photos";

export default function VendorBand({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  const H = headingAs;
  return (
    <section id="sell" aria-labelledby="sell-title" className="section-y border-t border-line bg-board/45 cv">
      <div className="container-x grid items-center gap-12 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
        <figure className="relative mx-auto w-full max-w-[340px] -rotate-3">
          {/* a pushpin, the way it hangs on the market wall */}
          <span aria-hidden="true" className="absolute -top-1.5 left-1/2 z-10 size-4 -translate-x-1/2 rounded-full bg-brick shadow-[0_2px_3px_rgba(30,27,23,0.35)]" />
          <div className="polaroid">
            <Pic photo={PHOTOS.spaceAvailable} sizes="340px" ratio="1 / 1" className="rounded-[2px]" />
          </div>
          <figcaption className="sr-only">The market&apos;s own Space Available sign</figcaption>
        </figure>
        <div>
          <p className="eyebrow mb-4">Sell at SOF Market</p>
          <H id="sell-title" className="t-h2 max-w-[40rem]">
            Have a big idea? Give it a place to grow.
          </H>
          <p className="t-lead measure mt-5 text-ink/85">
            A few spaces are open for unique products not already in the market. Makers, artists and new small businesses welcome.
          </p>
          <div className="relative mt-8 inline-block">
            <PlanButton prefill={{ reasons: ["sell"] }}>Ask about a space</PlanButton>
            <HandArrow className="absolute top-1/2 -right-20 hidden h-12 w-16 -translate-y-full rotate-[200deg] text-brick/70 lg:block" />
          </div>
          <p className="mt-4 text-[0.9375rem] text-muted">
            Prefer email? Write to{" "}
            <a href={`mailto:${BUSINESS.vendorEmail}?subject=${encodeURIComponent("Space enquiry")}`} className="link-u font-medium text-ink [overflow-wrap:anywhere]">
              {BUSINESS.vendorEmail}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
