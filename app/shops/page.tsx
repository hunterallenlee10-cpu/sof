import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { marketSchema } from "@/lib/schema";
import { Breadcrumbs, EXPLORE, KeepExploring } from "@/components/SubPage";
import ShopsDirectory from "@/components/sections/ShopsDirectory";
import GiftFinder from "@/components/GiftFinder/GiftFinder";
import FinalCta from "@/components/sections/FinalCta";

export const metadata: Metadata = pageMeta({
  title: "Local Shops A to Z in Leonardtown, MD | Shepherd's Old Field Market",
  description:
    "Browse the local makers, boutiques and small businesses at Shepherd's Old Field Market on Duke Street in Leonardtown, MD. Gifts, decor, sweets and Southern Maryland finds.",
  path: "/shops",
});

export default function ShopsPage() {
  return (
    <>
      <Breadcrumbs trail={[{ name: "Shops", path: "/shops" }]} schema={[marketSchema()]} />
      <ShopsDirectory headingAs="h1" />
      <GiftFinder />
      <KeepExploring links={[EXPLORE.eat, EXPLORE.visit, EXPLORE.sell]} />
      <FinalCta />
    </>
  );
}
