import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { brudergartenSchema, marketSchema } from "@/lib/schema";
import { Breadcrumbs, EXPLORE, KeepExploring } from "@/components/SubPage";
import EatAndDrink from "@/components/sections/EatAndDrink";
import Brudergarten from "@/components/sections/Brudergarten";
import FinalCta from "@/components/sections/FinalCta";

export const metadata: Metadata = pageMeta({
  title: "Lunch, Coffee and Craft Beer in Leonardtown, MD | SOF Market",
  description:
    "Botanic Deli and Cafe, Bowl 29 and Juice Buzz inside Shepherd's Old Field Market, and Brudergarten Beer Garden out back. Lunch and drinks on Duke Street, Leonardtown.",
  path: "/eat-and-drink",
});

export default function EatPage() {
  return (
    <>
      <Breadcrumbs trail={[{ name: "Eat and drink", path: "/eat-and-drink" }]} schema={[marketSchema(), brudergartenSchema()]} />
      <EatAndDrink headingAs="h1" />
      <Brudergarten />
      <KeepExploring links={[EXPLORE.shops, EXPLORE.events, EXPLORE.visit]} />
      <FinalCta />
    </>
  );
}
