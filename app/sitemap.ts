import { pages } from "@/lib/guides";
import liveDates from "@/lib/guides/live-dates.json";
import type { MetadataRoute } from "next";
import { blogs } from "@/lib/data/blogs";
import { industries, solutions } from "@/lib/data/marketing";
import { site } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/platform",
    "/solutions",
    ...solutions.map((item) => `/solutions/${item.slug}`),
    "/industries",
    ...industries.map((item) => `/industries/${item.slug}`),
    "/customers",
    "/clients/infinity-engineering-solutions",
    "/about",
    "/contact",
    "/pricing",
    "/security",
    "/privacy",
    "/cookies",
    "/terms",
    "/blog",
  ];
  const dates = new Map(Object.entries(liveDates));
  for (const path of [...routes, ...blogs.map((post) => "/blog/" + post.slug)])
    if (!dates.has(path)) dates.set(path, site.updated);
  for (const page of pages) dates.set(page.path, page.modified);
  return Array.from(dates, ([path, lastModified]) => ({
    url: site.url + path,
    lastModified,
  }));
}
