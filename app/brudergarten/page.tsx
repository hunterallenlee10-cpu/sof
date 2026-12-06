import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { brudergartenSchema, marketSchema } from "@/lib/schema";
import { Breadcrumbs, EXPLORE, KeepExploring } from "@/components/SubPage";
import EventsJsonLd from "@/components/EventsJsonLd";
import Brudergarten from "@/components/sections/Brudergarten";
import HolidayBand from "@/components/sections/HolidayBand";
import FinalCta from "@/components/sections/FinalCta";

export const metadata: Metadata = pageMeta({
  title: "Brudergarten Beer Garden in Leonardtown, MD | 20 Taps, Trivia, Karaoke",
  description:
    "Brudergarten Beer Garden behind Shepherd's Old Field Market: 20 taps of local craft beer, flights and cocktails, Snookball and cornhole, trivia Wednesdays and karaoke Thursdays.",
  path: "/brudergarten",
});

export default function BrudergartenPage() {
  return (
    <>
      <Breadcrumbs trail={[{ name: "Brudergarten", path: "/brudergarten" }]} schema={[brudergartenSchema(), marketSchema()]} />
      <EventsJsonLd />
      <div className="mt-6">
        <Brudergarten headingAs="h1" />
      </div>
      <HolidayBand />
      <KeepExploring links={[EXPLORE.eat, EXPLORE.shops, EXPLORE.visit]} />
      <FinalCta />
    </>
  );
}
