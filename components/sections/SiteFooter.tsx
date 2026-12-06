import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import Wordmark from "../Wordmark";
import MapCard from "../MapCard";
import { BrudergartenHours, MarketHours } from "../HoursTable";
import { FacebookIcon, InstagramIcon } from "../ui/SocialIcons";
import { BUSINESS } from "@/lib/business";

const QUICK = [
  { href: "/shops", label: "Shops A to Z" },
  { href: "/#gift-finder", label: "Gift Finder" },
  { href: "/eat-and-drink", label: "Eat and drink" },
  { href: "/brudergarten", label: "Brudergarten" },
  { href: "/events", label: "Events" },
  { href: "/visit", label: "Plan a visit" },
  { href: "/sell-at-sof-market", label: "Sell at SOF Market" },
];

export default function SiteFooter() {
  return (
    <footer id="site-footer" className="board border-t border-line pb-28 lg:pb-0">
      <div className="container-x grid gap-10 pt-16 pb-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14 lg:pt-20">
        <div>
          <Link href="/" className="inline-flex min-h-11 items-center text-[1.75rem]" aria-label="Shepherd's Old Field Market, home">
            <Wordmark />
          </Link>
          <p className="mt-3 font-display text-xl font-semibold">{BUSINESS.welcome}</p>
          <p className="mt-2 text-muted">In the heart of Leonardtown, St. Mary&apos;s County.</p>
          <a
            href={BUSINESS.phoneHref}
            className="mt-6 inline-flex min-h-11 items-center gap-2.5 font-display text-[2rem] leading-none font-bold text-brick hover:underline"
          >
            <Phone aria-hidden="true" className="size-6" strokeWidth={1.5} />
            {BUSINESS.phoneDisplay}
          </a>
          <ul className="mt-3 space-y-1">
            <li>
              <a href={`mailto:${BUSINESS.email}`} className="inline-flex min-h-11 items-center gap-2 [overflow-wrap:anywhere] hover:text-brick">
                <Mail aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.5} />
                {BUSINESS.email}
              </a>
            </li>
            <li>
              <a href={`mailto:${BUSINESS.vendorEmail}`} className="inline-flex min-h-11 items-center gap-2 [overflow-wrap:anywhere] hover:text-brick">
                <Mail aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.5} />
                <span>
                  {BUSINESS.vendorEmail} <span className="text-muted">(vendors)</span>
                </span>
              </a>
            </li>
          </ul>
          <div className="mt-5 flex gap-2">
            <a
              href={BUSINESS.facebook}
              target="_blank"
              rel="noopener"
              aria-label="Shepherd's Old Field Market on Facebook"
              className="inline-flex size-11 items-center justify-center rounded-md border border-line bg-cream transition-colors hover:border-ink"
            >
              <FacebookIcon />
            </a>
            <a
              href={BUSINESS.instagram}
              target="_blank"
              rel="noopener"
              aria-label="Shepherd's Old Field Market on Instagram"
              className="inline-flex size-11 items-center justify-center rounded-md border border-line bg-cream transition-colors hover:border-ink"
            >
              <InstagramIcon />
            </a>
          </div>
        </div>

        <MapCard />
      </div>

      <div className="container-x grid gap-10 border-t border-line py-12 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_0.8fr] lg:gap-14">
        <div>
          <h2 className="font-display text-xl font-bold">Market hours</h2>
          <MarketHours className="mt-3 text-[0.9375rem]" />
        </div>
        <div>
          <h2 className="font-display text-xl font-bold">Brudergarten Beer Garden</h2>
          <BrudergartenHours className="mt-3 text-[0.9375rem]" />
        </div>
        <nav aria-labelledby="footer-nav-title" className="sm:col-span-2 lg:col-span-1">
          <h2 id="footer-nav-title" className="font-display text-xl font-bold">
            Around the market
          </h2>
          <ul className="mt-2 grid grid-cols-2 gap-x-6 lg:grid-cols-1">
            {QUICK.map((q) => (
              <li key={q.href}>
                <Link href={q.href} className="inline-flex min-h-11 items-center hover:text-brick">
                  {q.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-1 py-6 text-[0.9375rem] text-muted sm:flex-row sm:justify-between">
          <p>© 2026 Shepherd&apos;s Old Field Market</p>
          <p>
            Built and operated by{" "}
            <a href="https://leeenterprisesunlimited.com" target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-ink">
              Lee Enterprises Unlimited
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
