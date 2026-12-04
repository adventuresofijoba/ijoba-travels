import { MetadataRoute } from "next";
import { supabase } from "@/lib/supabase";
import { SITE_URL } from "@/lib/utils";

// Rebuild the sitemap hourly so new packages/destinations/stories appear.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/destinations",
    "/packages",
    "/stories-and-tips",
    "/create-custom-package",
    "/about-us",
    "/contact-us",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  const [destinations, packages, stories] = await Promise.all([
    supabase
      .from("destinations")
      .select("slug, created_at")
      .eq("is_active", true),
    supabase.from("packages").select("slug, created_at").eq("is_active", true),
    supabase
      .from("stories")
      .select("slug, created_at, published_at")
      .eq("is_published", true),
  ]);

  for (const res of [destinations, packages, stories]) {
    if (res.error) console.error("Sitemap query failed:", res.error.message);
  }

  const dynamic = (
    rows: { slug: string; created_at?: string; published_at?: string }[] | null,
    base: string,
    priority: number,
  ): MetadataRoute.Sitemap =>
    (rows || [])
      .filter((r) => r.slug)
      .map((r) => ({
        url: `${SITE_URL}${base}/${r.slug}`,
        lastModified: r.published_at || r.created_at,
        changeFrequency: "weekly",
        priority,
      }));

  return [
    ...staticRoutes,
    ...dynamic(destinations.data, "/destinations", 0.7),
    ...dynamic(packages.data, "/packages", 0.7),
    ...dynamic(stories.data, "/stories-and-tips", 0.6),
  ];
}
