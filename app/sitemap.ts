import type { MetadataRoute } from "next";
import { blogs } from "@/lib/data/blogs";
import { site } from "@/lib/site";

// These routes are live but absent from the December 10 checkout.
// Retire the fallback once their source has been synced from production.
const productionOnly = {
  "/industries/refrigeration": "2026-12-26",
  "/industries/commercial-catering": "2026-12-26",
  "/resources": "2026-12-26",
  "/resources/service-report-template": "2026-12-26",
  "/resources/job-to-invoice-checklist": "2026-12-26",
  "/blog/engineering-maintenance-software": "2026-12-07",
  "/blog/hvac-electrical-business-software": "2026-12-07",
  "/blog/facility-management-software": "2026-12-07",
  "/blog/construction-contracting-software": "2026-12-07",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: Record<string, string | null> = JSON.parse(process.env.SITEMAP_PAGES!);
  const entries = new Map<string, string | null>(Object.entries(productionOnly));
  for (const [path, date] of Object.entries(pages)) {
    entries.set(path, date ?? entries.get(path) ?? null);
  }
  for (const post of blogs) {
    if (!/^[a-z0-9-]+$/i.test(post.slug)) continue;
    const modified = "updated" in post && typeof post.updated === "string" ? post.updated : post.date;
    entries.set(`/blog/${post.slug}`, modified);
  }
  // The live site contains content edits newer than the Git checkout.
  for (const path of ["/", "/industries", "/industries/hvac-electrical", "/industries/mep-contractors", "/clients/infinity-engineering-solutions"]) {
    if (entries.has(path) && (entries.get(path) ?? "") < "2026-12-26") entries.set(path, "2026-12-26");
  }
  const redirects: string[] = JSON.parse(process.env.SITEMAP_REDIRECTS!);
  for (const path of redirects) entries.delete(path);
  return Array.from(entries, ([path, date]) => ({
    url: site.url + (path === "/" ? "" : path),
    ...(date && { lastModified: date }),
  }));
}
