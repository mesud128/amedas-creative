import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/contact"].map((p) => ({ url: `${siteConfig.url}${p}` }));
}
