import type { ReactNode } from "react";
import type { PlannerPrefill } from "./VisitPlanner/types";

/**
 * Anything that opens the Visit Planner is a real <button>. It is plain markup (no client component per button):
 * PlannerProvider listens for clicks on [data-plan] once, for the whole page.
 */
export default function PlanButton({
  prefill,
  className = "btn btn-primary",
  children = "Plan My Visit",
  ariaLabel,
}: {
  prefill?: PlannerPrefill;
  className?: string;
  children?: ReactNode;
  ariaLabel?: string;
}) {
  return (
    <button type="button" className={className} aria-haspopup="dialog" aria-label={ariaLabel} data-plan={JSON.stringify(prefill ?? {})}>
      {children}
    </button>
  );
}
