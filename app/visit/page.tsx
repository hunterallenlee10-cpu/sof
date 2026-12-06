import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Navigation, Phone } from "lucide-react";
import InlinePlanner from "@/components/InlinePlanner";
import HoursTag from "@/components/HoursTag";
import MapCard from "@/components/MapCard";
import Pic from "@/components/ui/Pic";
import FinalCta from "@/components/sections/FinalCta";
import { ADDRESS_LINE, BUSINESS, MAPS_URL } from "@/lib/business";
import { PHOTOS } from "@/lib/photos";
import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema, brudergartenSchema, graph, marketSchema } from "@/lib/schema";

const TITLE = "Hours and Directions | Shepherd's Old Field Market, Leonardtown";
const DESCRIPTION =
  "Hours, directions and contact for Shepherd's Old Field Market, 22725 Duke Street, Leonardtown, MD 20650. Call (240) 309-4067 or plan your visit online.";

export const metadata: Metadata = pageMeta({ title: TITLE, description: DESCRIPTION, path: "/visit" });

const tiles = [
  { href: BUSINESS.phoneHref, icon: Phone, title: "Call", line: BUSINESS.phoneDisplay, external: false },
  { href: MAPS_URL, icon: Navigation, title: "Directions", line: ADDRESS_LINE, external: true },
  { href: `mailto:${BUSINESS.email}`, icon: Mail, title: "Email", line: BUSINESS.email, external: false },
];

export default function VisitPage() {
  return (
    <>
      <JsonLd
        data={graph(
          marketSchema(),
          brudergartenSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Plan your visit", path: "/visit" },
          ]),
        )}
      />
      <section aria-labelledby="visit-title" className="pt-10 pb-14 lg:pt-16 lg:pb-20">
        <div className="container-x grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <p className="eyebrow mb-4">Visit</p>
            <h1 id="visit-title" className="t-display">
              Plan your visit
            </h1>
            <p className="t-lead mt-4 font-medium text-muted">to Shepherd&apos;s Old Field Market in Leonardtown, MD</p>
            <p className="t-lead measure mt-6">
              {BUSINESS.name} is a gift shop and makers market at {ADDRESS_LINE}, in the heart of Leonardtown, St. Mary&apos;s
              County. An easy drive from Lexington Park, California, Hollywood and Mechanicsville.
            </p>
          </div>
          <figure className="polaroid mx-auto w-full max-w-[600px] -rotate-1">
            <Pic photo={PHOTOS.storefront} sizes="(min-width: 1024px) 580px, 92vw" ratio="4 / 3" className="rounded-[2px]" />
            <figcaption className="px-1 pt-2.5 font-display text-[1.0625rem] font-semibold">Look for the porch with the string lights</figcaption>
          </figure>
        </div>

        <ul className="container-x mt-12 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {tiles.map((t) => (
            <li key={t.title}>
              <a
                href={t.href}
                {...(t.external ? { target: "_blank", rel: "noopener" } : {})}
                className="board lift group flex h-full min-w-0 items-start gap-4 rounded-[8px] p-5"
              >
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-brick text-white">
                  <t.icon aria-hidden="true" className="size-5" strokeWidth={1.5} />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-xl font-bold group-hover:text-brick">{t.title}</span>
                  <span className="block text-[0.9375rem] [overflow-wrap:anywhere] text-ink/80">{t.line}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="planner-heading" className="section-y border-t border-line bg-board/45">
        <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,4.5fr)] lg:gap-14">
          <div className="min-w-0">
            <h2 id="planner-heading" className="t-h2 mb-6">
              Build your plan
            </h2>
            <InlinePlanner />
          </div>
          <div className="min-w-0 lg:pt-16">
            <HoursTag />
          </div>
        </div>
      </section>

      <section aria-labelledby="map-title" className="section-y">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
          <div>
            <h2 id="map-title" className="t-h2">
              Find the porch on Duke Street.
            </h2>
            <p className="t-lead measure mt-4 text-ink/85">
              Look for the SOF MARKET sign, the black porch with string lights and the butterfly mural.
            </p>
            <p className="mt-6 text-ink/80">
              While you are here:{" "}
              <Link href="/shops" className="link-u font-medium">
                the shops
              </Link>
              ,{" "}
              <Link href="/eat-and-drink" className="link-u font-medium">
                lunch inside
              </Link>{" "}
              and{" "}
              <Link href="/brudergarten" className="link-u font-medium">
                Brudergarten out back
              </Link>
              .
            </p>
          </div>
          <MapCard />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
