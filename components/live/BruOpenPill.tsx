import LiveText from "./LiveText";

/** "Pouring now until 1 AM" with an amber dot that glows while the taps are open. */
export default function BruOpenPill({ className = "" }: { className?: string }) {
  return (
    <span
      className={`bru-pill inline-flex h-10 min-w-[15.5rem] items-center gap-2.5 rounded-full border border-chalk/25 px-4 text-[0.9375rem] font-medium text-chalk ${className}`}
    >
      <span aria-hidden="true" className="relative inline-flex size-2.5 shrink-0 rounded-full border border-chalk/60">
        <span className="dot-live dot-bru absolute -inset-px rounded-full bg-amber shadow-[0_0_10px_2px_rgba(242,169,59,0.7)]" />
      </span>
      <LiveText k="bp" fallback="Open Tuesday to Sunday" />
    </span>
  );
}
