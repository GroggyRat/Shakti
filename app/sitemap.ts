import type { MetadataRoute } from "next";
import { nav, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "weekly", priority: 1 },
    ...nav.map((item) => ({
      url: `${site.url}${item.href}`,
      changeFrequency:
        item.href === "/menu" ? ("weekly" as const) : ("monthly" as const),
      priority: item.href === "/menu" ? 0.9 : 0.6,
    })),
    { url: `${site.url}/privacy`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
