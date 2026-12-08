import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Open to search engines and AI crawlers alike — we want Rodney's story found.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
