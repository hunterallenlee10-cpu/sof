import { ArrowUpRight } from "lucide-react";
import { BUSINESS } from "@/lib/business";

// Refresh before launch: this was the figure on the market's Facebook page on Nov 11, 2026.
const PCT = 92;
const COUNT = 28;

/** No review text is quoted until the owner sends real reviews with permission; the honest stat leads instead. */
export default function Reviews() {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <section aria-labelledby="reviews-title" className="section-y border-t border-line cv">
      <div className="container-x">
        <div className="paper relative grid items-center gap-8 overflow-hidden rounded-[10px] p-6 sm:p-10 md:grid-cols-[auto_minmax(0,1fr)] md:gap-12 lg:p-14">
          <div className="relative mx-auto size-[168px] sm:size-[196px]" aria-hidden="true">
            <svg viewBox="0 0 120 120" className="size-full -rotate-90">
              <circle cx="60" cy="60" r={r} fill="none" stroke="var(--color-line)" strokeWidth="8" />
              <circle
                cx="60"
                cy="60"
                r={r}
                fill="none"
                stroke="var(--color-brick)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${(c * PCT) / 100} ${c}`}
              />
            </svg>
            <span className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-[3rem] leading-none font-bold text-brick sm:text-[3.5rem]">{PCT}%</span>
              <span className="mt-1 text-[0.8125rem] font-semibold tracking-[0.12em] text-muted uppercase">recommend</span>
            </span>
          </div>
          <div>
            <p className="eyebrow mb-4">What people say</p>
            <h2 id="reviews-title" className="t-h2 max-w-[40rem]">
              <span className="text-brick">{PCT}%</span> of {COUNT} Facebook reviewers recommend SOF Market.
            </h2>
            <p className="t-lead mt-4 max-w-[34rem] text-ink/80">Read what neighbours wrote, in their own words, on the market&apos;s Facebook page.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={`${BUSINESS.facebook}/reviews`} target="_blank" rel="noopener" className="btn btn-primary">
                Read reviews on Facebook <ArrowUpRight aria-hidden="true" className="nudge size-4" strokeWidth={1.75} />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <a href={BUSINESS.instagram} target="_blank" rel="noopener" className="link-u inline-flex min-h-11 items-center gap-1.5 font-semibold">
                Follow along on Instagram <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.5} />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
