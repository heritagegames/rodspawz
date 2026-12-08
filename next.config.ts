import type { NextConfig } from "next";

// Old rodspawz.com pages (FrontPage era) → their new homes, so links and
// search results from the last 20 years still land somewhere friendly.
const legacy: Record<string, string> = {
  "/index.htm": "/",
  "/default.htm": "/",
  "/LegacyOfRod.htm": "/legacy-of-rod",
  "/RPStory.htm": "/our-story",
  "/Press.htm": "/our-story#press",
  "/health.htm": "/healthy-pawz",
  "/TreatMix.htm": "/bake-your-own",
  "/Products.htm": "/what-we-made",
  "/BagOfPawz.htm": "/what-we-made",
  "/TrainingTreats.htm": "/what-we-made",
  "/DoggieBaskets.htm": "/what-we-made",
  "/GiftBasket.htm": "/what-we-made",
  "/WireBasket.htm": "/what-we-made",
  "/WickerBasket.htm": "/what-we-made",
  "/BandanaFrisbee.htm": "/what-we-made",
  "/BaseballCap.htm": "/what-we-made",
  "/LongTee.htm": "/what-we-made",
  "/ShortTee.htm": "/what-we-made",
  "/SpaProducts.htm": "/what-we-made",
  "/PoochProducts.htm": "/what-we-made",
  "/WhereToBuy.htm": "/our-story",
  "/ContactUs.htm": "/our-story",
};

const nextConfig: NextConfig = {
  async redirects() {
    return Object.entries(legacy).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
