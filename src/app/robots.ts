import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    /*
      The static export writes an RSC payload (index.txt, __next.*.txt) beside
      every page. Google crawled them as text duplicates of the pages with no
      canonical ("Duplicate without user-selected canonical"). The HTML is
      complete without them, so keep crawlers out.
    */
    rules: { userAgent: "*", allow: "/", disallow: ["/*.txt$"] },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
