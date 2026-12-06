import { CalendarDays, Mic, Trophy } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import PlanButton from "../PlanButton";
import Pic from "../ui/Pic";
import LiveText from "../live/LiveText";
import { PHOTOS } from "@/lib/photos";

/** An event as a paper ticket: a stub with the day, a perforation, the details. */
function Ticket({ stub, icon: Icon, title, children, as: H = "h3" }: { stub: string; icon: LucideIcon; title: string; children: React.ReactNode; as?: "h2" | "h3" }) {
  return (
    <li className="ticket grid grid-cols-[6.25rem_minmax(0,1fr)] sm:grid-cols-[7rem_minmax(0,1fr)]">
      <div className="ticket-stub flex flex-col items-center justify-center gap-2 px-2 py-5 text-center">
        <Icon aria-hidden="true" className="size-5 text-brick" strokeWidth={1.5} />
        <span className="font-display text-[0.875rem] leading-[1.1] font-bold sm:text-[1.0625rem]">{stub}</span>
      </div>
      <div className="px-5 py-5 sm:px-6">
        <H className="t-h3">{title}</H>
        <p className="mt-1.5 text-ink/85">{children}</p>
      </div>
    </li>
  );
}

/**
 * Events. Every changing word (days until Christmas, the next First Friday dates) is written by the inline
 * head script before first paint, in New York time. From November 1 to December 25 the Christmas card shows;
 * from December 26 it steps aside on its own and the weekly events lead.
 */
export default function HolidayBand({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  const H = headingAs;
  const Sub = headingAs === "h1" ? "h2" : "h3";
  return (
    <section id="events" aria-labelledby="events-title" className="section-y border-t border-line cv">
      <div className="container-x">
        <div className="max-w-[46rem]">
          <p className="eyebrow mb-4">Events and holidays</p>
          <H id="events-title" className="t-h2">
            Something on every week.
          </H>
          <p className="t-lead mt-4 text-ink/80">Monthly sales in the shops, trivia and karaoke at Brudergarten.</p>
        </div>

        <div className="head-gap grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          {/* In season: the countdown, like a flip calendar on the shop counter */}
          <div className="season-xmas pb-12">
            <div className="relative mx-auto max-w-[440px]">
              <figure className="polaroid rotate-[1.5deg]">
                <Pic photo={PHOTOS.countdown} sizes="(min-width: 1024px) 420px, 88vw" ratio="16 / 10" className="rounded-[2px]" />
                <figcaption className="max-w-[48%] px-1 pt-2.5 pb-1 font-display text-[1.0625rem] leading-tight font-semibold">
                  The real one, in the front window
                </figcaption>
              </figure>
              <div className="absolute -right-2 -bottom-12 z-10 w-[56%] -rotate-2 rounded-[10px] bg-ink p-2 text-cream shadow-lift sm:-right-6">
                <div className="flip relative overflow-hidden rounded-[6px] bg-[#2a251f] px-4 pt-5 pb-4 text-center">
                  <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px bg-black/60" />
                  <span className="block font-display text-[3.5rem] leading-none font-bold tabular-nums sm:text-[4.5rem]">
                    <LiveText k="xn" />
                  </span>
                  <span className="mt-2 block text-[0.75rem] font-semibold tracking-[0.08em] text-chalk/85 uppercase sm:text-[0.8125rem]">
                    <LiveText k="xl" />
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Out of season: the yard in the evening */}
          <div className="season-off">
            <figure className="polaroid mx-auto max-w-[440px] -rotate-[1.5deg]">
              <Pic photo={PHOTOS.picnic} sizes="(min-width: 1024px) 420px, 88vw" ratio="4 / 3" className="rounded-[2px]" />
              <figcaption className="px-1 pt-2.5 font-display text-[1.0625rem] font-semibold">The Brudergarten patio</figcaption>
            </figure>
          </div>

          <div>
            <ul className="grid gap-4">
              <Ticket as={Sub} stub="First weekend" icon={CalendarDays} title="First Friday Weekend Sales">
                Sales at select shops throughout the market. <LiveText k="ff" fallback="The first weekend of every month that includes a Friday." />
              </Ticket>
              <Ticket as={Sub} stub="Wednesdays" icon={Trophy} title="Trivia Night">
                7 to 9 PM at Brudergarten. Indoors, teams of 2 to 6.
              </Ticket>
              <Ticket as={Sub} stub="Thursdays" icon={Mic} title="Karaoke Night">
                Every Thursday night at Brudergarten.
              </Ticket>
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <PlanButton prefill={{ reasons: ["holiday"] }} />
              <a href="/events" className="link-u inline-flex min-h-11 items-center font-semibold">
                All events
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
