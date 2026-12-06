import type { Metadata, Viewport } from "next";
import { Work_Sans, Zilla_Slab } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import PlannerProvider from "@/components/VisitPlanner/PlannerProvider";
import HolidayBar from "@/components/sections/HolidayBar";
import SiteHeader from "@/components/sections/SiteHeader";
import SiteFooter from "@/components/sections/SiteFooter";
import MobileBar from "@/components/MobileBar";
import RouteScrollTop from "@/components/RouteScrollTop";
import { BUSINESS, INDEXABLE, SITE_URL } from "@/lib/business";
import { LIVE_CONFIG } from "@/lib/hours";
import { liveScript } from "@/lib/live";

const zilla = Zilla_Slab({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-zilla",
  display: "swap",
});

const work = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Gift Shop in Leonardtown, MD | Shepherd's Old Field Market",
    template: "%s | Shepherd's Old Field Market",
  },
  applicationName: BUSINESS.name,
  openGraph: {
    type: "website",
    siteName: BUSINESS.name,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  // Indexing comes from the environment (lib/business.ts): previews never index. next.config.ts also sends
  // X-Robots-Tag: noindex on every *.vercel.app host, so the production alias stays out of search too.
  robots: INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
  formatDetection: { telephone: true, address: true, email: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F5EFE3",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The inline script below adds data- attributes and custom properties to <html> before first paint.
    <html lang="en" data-scroll-behavior="smooth" className={`${zilla.variable} ${work.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: liveScript(LIVE_CONFIG) }} />
      </head>
      <body className="relative min-h-dvh">
        {/* Sentinels for the quick bar and back-to-top button (IntersectionObserver, no scroll listeners). */}
        <div id="sentinel-bar" aria-hidden="true" className="pointer-events-none absolute top-0 left-0 h-[60vh] w-px" />
        <div id="sentinel-top" aria-hidden="true" className="pointer-events-none absolute top-0 left-0 h-[150vh] w-px" />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-md focus:bg-ink focus:px-4 focus:py-3 focus:text-cream"
        >
          Skip to content
        </a>
        <PlannerProvider>
          <HolidayBar />
          <SiteHeader />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <SiteFooter />
          <MobileBar />
          <RouteScrollTop />
        </PlannerProvider>
        {/* Only on Vercel builds: elsewhere the insights script 404s and logs a console error. */}
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  );
}
