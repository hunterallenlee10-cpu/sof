import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { Breadcrumbs, EXPLORE, KeepExploring } from "@/components/SubPage";
import EventsJsonLd from "@/components/EventsJsonLd";
import HolidayBand from "@/components/sections/HolidayBand";
import Brudergarten from "@/components/sections/Brudergarten";
import FinalCta from "@/components/sections/FinalCta";

export const metadata: Metadata = pageMeta({
  title: "Events in Leonardtown, MD: Trivia, Karaoke, First Friday | SOF Market",
  description:
    "What's on at Shepherd's Old Field Market: First Friday Weekend Sales at select shops, trivia Wednesdays 7 to 9 PM and karaoke Thursdays at Brudergarten, Leonardtown.",
  path: "/events",
});

export default function EventsPage() {
  return (
    <>
      <Breadcrumbs trail={[{ name: "Events", path: "/events" }]} />
      <EventsJsonLd />
      <HolidayBand headingAs="h1" />
      <Brudergarten />
      <KeepExploring links={[EXPLORE.shops, EXPLORE.eat, EXPLORE.visit]} />
      <FinalCta />
    </>
  );
}
