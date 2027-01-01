import { showServices } from "@/lib/services";
import { coffeeGuides, guideUrl } from "@/lib/coffee-guides";
import type { MetadataRoute } from "next";

const BASE_URL = "https://masaki-portfolio.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/journey", "/coffee-tools", ...(process.env.NEXT_PUBLIC_GEAR_MODE==="live"?["/coffee-tools/gear"]:[]), "/bench", "/brew-advisor", "/roast-timer", "/cup-journal", "/portfolio", ...(showServices ? ["/products"] : []), "/insights", ...coffeeGuides.map(g => guideUrl(g.slug)), "/contact"];
  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
