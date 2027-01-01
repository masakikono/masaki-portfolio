import { showServices } from "@/lib/services";
import { coffeeGuides, guideUrl } from "@/lib/coffee-guides";
import { canonicalOrigin, isCloudflareProduction } from "@/lib/seo.mjs";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isCloudflareProduction(process.env)) return [];
  const routes = ["/", "/journey", "/coffee-tools", ...(process.env.NEXT_PUBLIC_GEAR_MODE==="live"?["/coffee-tools/gear"]:[]), "/bench", "/brew-advisor", "/roast-timer", "/cup-journal", "/portfolio", ...(showServices ? ["/products"] : []), "/insights", "/contact"];
  const pages: MetadataRoute.Sitemap = routes.map(route => ({url: canonicalOrigin + route}));
  for (const guide of coffeeGuides) {
    const en = canonicalOrigin + guideUrl(guide.slug,"en"), ja = canonicalOrigin + guideUrl(guide.slug,"ja");
    const alternates = {languages:{en,ja,"x-default":en}};
    pages.push({url:en,alternates},{url:ja,alternates});
  }
  return pages;
}
