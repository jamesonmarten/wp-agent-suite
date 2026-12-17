import type { MetadataRoute } from "next";

const SITE_URL = "https://wp.devcabin.tech";

const AGENTS = [
  "vulnerability-scanner",
  "plugin-recommender",
  "speed-optimizer",
  "maintenance-report",
  "child-theme-builder",
  "link-checker",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    ...AGENTS.map((slug) => ({
      url: `${SITE_URL}/agents/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
