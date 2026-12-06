import { BRUDERGARTEN_HOURS, MARKET_HOURS, hoursRows, type Span } from "@/lib/hours";

/** Hours as a definition list. Today's row lights up in brick (amber at night) from CSS, before first paint. */
export function HoursList({ table, className = "", label }: { table: Record<number, Span>; className?: string; label?: string }) {
  return (
    <dl className={`grid gap-0.5 ${className}`} aria-label={label}>
      {hoursRows(table).map((r) => (
        <div key={r.days} data-days={r.weekdays.join(" ")} className="hrow -mx-2 grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 rounded-[4px] px-2 py-1.5">
          <dt className="text-muted">
            {r.days}
            <span className="hrow-today ml-1.5 text-[0.8125rem] font-medium whitespace-nowrap">(today)</span>
          </dt>
          <dd className="font-medium whitespace-nowrap tabular-nums">{r.hours}</dd>
        </div>
      ))}
    </dl>
  );
}

export const MarketHours = (p: { className?: string }) => <HoursList table={MARKET_HOURS} label="Market hours" {...p} />;
export const BrudergartenHours = (p: { className?: string }) => <HoursList table={BRUDERGARTEN_HOURS} label="Brudergarten hours" {...p} />;
