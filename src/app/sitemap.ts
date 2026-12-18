// src/app/sitemap.ts
import type { MetadataRoute } from "next";
import { TIRES } from "@/data/tires";
import { SITE_URL } from "@/lib/paths";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/tires/`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/guide/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/cart/`, changeFrequency: "monthly", priority: 0.5 },
  ];

  const productRoutes: MetadataRoute.Sitemap = TIRES.map((tire) => ({
    url: `${SITE_URL}/tires/${tire.slug}/`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...productRoutes];
}