import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${site.url}/`, lastModified: site.verifiedOn.iso, changeFrequency: "monthly", priority: 1 }];
}
