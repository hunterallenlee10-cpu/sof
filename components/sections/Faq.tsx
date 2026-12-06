import { Mail, Phone, Plus } from "lucide-react";
import LiveText from "../live/LiveText";
import { MarketHours } from "../HoursTable";
import { FAQ } from "@/lib/faq";
import { BUSINESS } from "@/lib/business";

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y border-t border-line cv">
      <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <p className="eyebrow mb-4">Good to know</p>
          <h2 id="faq-title" className="t-h2">
            Questions, answered.
          </h2>

          {/* Still stuck? A real person, the hours and both ways to reach them. */}
          <aside aria-labelledby="faq-ask" className="tag mt-8 max-w-[26rem] px-6 pt-10 pb-6 lg:sticky lg:top-24">
            <span className="tag-hole top-[12px] left-[22px]" aria-hidden="true" />
            <h3 id="faq-ask" className="t-h3">
              Ask the front desk
            </h3>
            <p className="mt-1.5 flex items-center gap-2 font-medium">
              <span aria-hidden="true" className="relative inline-flex size-2 shrink-0 rounded-full border border-muted">
                <span className="dot-live dot-market absolute -inset-px rounded-full bg-brick" />
              </span>
              <LiveText k="mp" fallback="Open Tuesday to Sunday" />
            </p>
            <MarketHours className="mt-4 text-[0.9375rem]" />
            <div className="mt-5 grid gap-2">
              <a href={BUSINESS.phoneHref} className="btn btn-primary w-full">
                <Phone aria-hidden="true" className="size-4" strokeWidth={1.5} />
                Call {BUSINESS.phoneDisplay}
              </a>
              <a href={`mailto:${BUSINESS.email}`} className="btn btn-ghost w-full">
                <Mail aria-hidden="true" className="size-4" strokeWidth={1.5} />
                Email the market
              </a>
            </div>
          </aside>
        </div>

        <div className="border-t border-line">
          {FAQ.map((f) => (
            <details key={f.q} name="faq" className="acc group border-b border-line">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-[1.25rem] leading-snug font-semibold transition-colors hover:text-brick sm:text-[1.375rem] [&::-webkit-details-marker]:hidden">
                <h3>{f.q}</h3>
                <span
                  aria-hidden="true"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line transition-[transform,background-color,border-color,color] duration-300 group-open:rotate-45 group-open:border-brick group-open:bg-brick group-open:text-cream"
                >
                  <Plus className="size-4" strokeWidth={1.75} />
                </span>
              </summary>
              <p className="max-w-[44rem] pb-6 text-[1.0625rem] text-ink/85">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
