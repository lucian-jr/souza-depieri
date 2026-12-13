import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/data/site";
import { allowIndexing } from "@/lib/indexing";
import { indexablePages } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!allowIndexing()) return [];

  return indexablePages.map((page) => ({
    url: page.path === "/" ? siteUrl : `${siteUrl}${page.path}`,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
