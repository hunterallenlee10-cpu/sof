import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { organizationSchema } from "@/lib/schema";
import { Breadcrumbs, EXPLORE, KeepExploring } from "@/components/SubPage";
import VendorBand from "@/components/sections/VendorBand";
import UnderOneRoof from "@/components/sections/UnderOneRoof";
import LumberyardStory from "@/components/sections/LumberyardStory";

export const metadata: Metadata = pageMeta({
  title: "Sell at SOF Market | Vendor Spaces in Leonardtown, MD",
  description:
    "Have a unique product? A few vendor spaces are open at Shepherd's Old Field Market in Leonardtown, MD, for makers, artists and new small businesses. Email MarketingSOFMarket@gmail.com.",
  path: "/sell-at-sof-market",
});

export default function SellPage() {
  return (
    <>
      <Breadcrumbs trail={[{ name: "Sell at SOF Market", path: "/sell-at-sof-market" }]} schema={[organizationSchema()]} />
      <VendorBand headingAs="h1" />
      <LumberyardStory />
      <UnderOneRoof />
      <KeepExploring links={[EXPLORE.shops, EXPLORE.events, EXPLORE.visit]} />
    </>
  );
}
