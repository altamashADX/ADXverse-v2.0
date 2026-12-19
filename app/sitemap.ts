import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { DIVISIONS } from "@/content/divisions";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "", priority: 1.0, changeFrequency: "weekly" },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" },
    { path: "/businesses", priority: 0.9, changeFrequency: "weekly" },
    ...DIVISIONS.map((d) => ({
      path: `/businesses/${d.slug}`,
      priority: 0.9,
      changeFrequency: "monthly" as const,
    })),
    { path: "/industries", priority: 0.8, changeFrequency: "monthly" },
    { path: "/projects", priority: 0.8, changeFrequency: "monthly" },
    { path: "/insights", priority: 0.8, changeFrequency: "monthly" },
    { path: "/locations/kolkata", priority: 0.8, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
  ];

  return staticPaths.map((entry) => ({
    url: `${SITE_URL}${entry.path}`,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
