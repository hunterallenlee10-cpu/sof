import type { ReactNode } from "react";

export default function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  className = "",
  dark = false,
  as: H = "h2",
}: {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
  dark?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <div className={`max-w-[46rem] ${className}`}>
      {eyebrow && <p className={`eyebrow mb-4 ${dark ? "!text-amber" : ""}`}>{eyebrow}</p>}
      <H id={id} className="t-h2">
        {title}
      </H>
      {intro && <p className={`t-lead mt-4 ${dark ? "text-chalk/85" : "text-ink/80"}`}>{intro}</p>}
    </div>
  );
}
