import LiveText from "./LiveText";

/** "Open now until 7 PM", "Opens today at 10 AM", "Opens Tuesday 10 AM". Set `display` with className. */
export default function OpenNowPill({ className = "", tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const skin = tone === "dark" ? "inline-flex h-10 border-chalk/30 bg-white/5 px-4 text-[0.9375rem] text-chalk" : "h-9 border-line bg-paper px-3 text-[0.8125rem] text-ink";
  return (
    <span className={`items-center justify-center gap-2 rounded-full border font-medium whitespace-nowrap ${skin} ${className}`}>
      <span aria-hidden="true" className={`relative inline-flex size-2 shrink-0 items-center justify-center rounded-full border ${tone === "dark" ? "border-chalk/60" : "border-muted"}`}>
        <span className={`dot-live dot-market absolute -inset-px rounded-full ${tone === "dark" ? "bg-amber" : "bg-brick"}`} />
      </span>
      <LiveText k="mp" fallback="Open Tuesday to Sunday" />
    </span>
  );
}
