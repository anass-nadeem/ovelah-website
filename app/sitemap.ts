import type { MetadataRoute } from "next";
import { blogs } from "@/lib/data/blogs";
import { industries, solutions } from "@/lib/data/marketing";
import { site } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/platform", "/solutions", ...solutions.map(item => `/solutions/${item.slug}`), "/industries", ...industries.map(item => `/industries/${item.slug}`), "/customers", "/clients/infinity-engineering-solutions", "/about", "/contact", "/pricing", "/security", "/privacy", "/cookies", "/terms", "/blog"];
  return [...routes.map(path => ({ url: site.url + path, lastModified: site.updated })), ...blogs.map(post => ({ url: `${site.url}/blog/${post.slug}`, lastModified: site.updated }))];
}
