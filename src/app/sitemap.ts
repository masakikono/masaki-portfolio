import { SITE_URL } from "@/lib/site-url";
import { labSitemapPaths } from "@/lib/lab";
import type { MetadataRoute } from "next";

const BASE_URL = SITE_URL;

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/journey", "/coffee-tools", "/bench", "/roast-timer", "/brew-advisor", "/portfolio", "/products", "/insights", "/contact"];
  return [...routes.map<MetadataRoute.Sitemap[number]>((route) => ({
    url: `${BASE_URL}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  })), ...labSitemapPaths().map(a=>({url:BASE_URL+a.path,lastModified:a.updatedAt}))];
}
