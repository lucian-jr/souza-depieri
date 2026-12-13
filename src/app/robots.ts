import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/data/site";
import { allowIndexing } from "@/lib/indexing";

export default function robots(): MetadataRoute.Robots {
  if (!allowIndexing()) {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
