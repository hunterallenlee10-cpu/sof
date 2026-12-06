import type { LucideIcon } from "lucide-react";

const TONES = {
  mustard: "bg-mustard text-ink",
  brick: "bg-brick text-cream",
  board: "bg-board text-ink",
  ink: "bg-ink text-cream",
} as const;

/**
 * A designed sign in brand colours, used where the market has not sent a photo yet. It reads as a painted
 * shop sign, not a gap: name in slab type, a line-drawn mark, a stitched border. Decorative: the card next
 * to it carries the name as text.
 */
export default function DesignedTile({
  name,
  line,
  icon: Icon,
  tone = "mustard",
  className = "",
  size = "md",
}: {
  name: string;
  line?: string;
  icon: LucideIcon;
  tone?: keyof typeof TONES;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const dash = tone === "board" || tone === "mustard" ? "border-ink/35" : "border-cream/45";
  return (
    <div aria-hidden="true" className={`relative isolate flex h-full w-full overflow-hidden rounded-[6px] ${TONES[tone]} ${className}`}>
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-60" style={{ backgroundImage: "var(--grain)" }} />
      <Icon
        className={`pointer-events-none absolute -right-[12%] -bottom-[14%] -z-10 opacity-[0.16] ${size === "sm" ? "size-[78%]" : "size-[70%]"}`}
        strokeWidth={1}
      />
      <div className={`m-2.5 flex flex-1 flex-col justify-between rounded-[4px] border border-dashed ${dash} ${size === "sm" ? "p-3" : "p-5 sm:p-6"}`}>
        <Icon className={size === "sm" ? "size-6" : "size-8"} strokeWidth={1.5} />
        <div>
          <p className={`font-display leading-[0.95] font-bold ${size === "lg" ? "text-[2.5rem] sm:text-[3rem]" : size === "sm" ? "text-[1.5rem]" : "text-[2rem]"}`}>
            {name}
          </p>
          {line && <p className={`mt-2 font-medium ${size === "sm" ? "text-[0.8125rem]" : "text-[0.9375rem]"} opacity-85`}>{line}</p>}
        </div>
      </div>
    </div>
  );
}
