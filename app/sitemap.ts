import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Every public page. Add new pages here. (No lastModified on purpose: new Date() is not allowed
// during prerender with Cache Components, and Google works fine without it.)
const paths = [
  { path: "", priority: 1 },
  { path: "/services", priority: 0.9 },
  { path: "/opportunities", priority: 0.9 },
  { path: "/about", priority: 0.7 },
  { path: "/contact", priority: 0.8 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
  { path: "/refund-policy", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map(({ path, priority }) => ({ url: `${site.url}${path}`, priority }));
}
