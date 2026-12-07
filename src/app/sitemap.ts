import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/site";
import { statusCategories } from "@/lib/status-categories";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      changeFrequency: "daily",
      priority: 1,
    },
    ...Object.values(statusCategories).map((category) => ({
      url: absoluteUrl(category.route),
      changeFrequency: "daily" as const,
      priority: 0.8,
    })),
  ];
}
