import LiveText from "./live/LiveText";
import { BrudergartenHours, MarketHours } from "./HoursTable";

/** Both sets of hours on a kraft hang tag, with today's row lit from CSS before the first paint. */
export default function HoursTag({ headingLevel = 2 }: { headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="relative pt-10">
      <span aria-hidden="true" className="absolute top-0 left-[27px] z-10 h-[61px] w-px bg-brick" />
      <span aria-hidden="true" className="absolute top-[-3px] left-[24px] z-10 size-[7px] rounded-full bg-ink" />
      <div className="tag px-5 pt-9 pb-6 sm:px-7">
        <span className="tag-hole top-[12px] left-[22px]" aria-hidden="true" />
        <H className="t-h3">Market hours</H>
        <p className="mt-1 flex items-center gap-2 text-[0.9375rem] font-medium">
          <span aria-hidden="true" className="relative inline-flex size-2 shrink-0 rounded-full border border-muted">
            <span className="dot-live dot-market absolute -inset-px rounded-full bg-brick" />
          </span>
          <LiveText k="mp" fallback="Open Tuesday to Sunday" />
        </p>
        <MarketHours className="mt-3" />
        <H className="t-h3 mt-7">Brudergarten Beer Garden</H>
        <p className="mt-1 text-[0.9375rem] font-medium">
          <LiveText k="bp" fallback="Open Tuesday to Sunday" />
        </p>
        <BrudergartenHours className="mt-3" />
      </div>
    </div>
  );
}
