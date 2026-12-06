/**
 * Live words ("Open now", "Pouring now until 1 AM", "19"). The inline head script writes the real text into a
 * CSS custom property before first paint (see lib/live.ts); `fallback` is a timeless line that only shows
 * if JavaScript is off. Same markup on server and client, so there is nothing to hydrate or mismatch.
 */
export type LiveKey = "mh" | "md" | "mp" | "bp" | "xn" | "xl" | "ff";

export default function LiveText({ k, fallback, className = "" }: { k: LiveKey; fallback?: string; className?: string }) {
  return (
    <span className={`lv lv-${k} ${className}`}>
      <span className="lv-fb">{fallback}</span>
    </span>
  );
}
