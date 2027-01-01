import type { MetadataRoute } from "next";
import { canonicalOrigin, isCloudflareProduction, isPublicBuild } from "@/lib/seo.mjs";

export default function robots(): MetadataRoute.Robots {
  if (!isPublicBuild(process.env)) return { rules: { userAgent: "*", disallow: "/" } };
  // Account endpoints aren't public content; member pages separately use noindex.
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
    ...(isCloudflareProduction(process.env) ? { sitemap: canonicalOrigin + "/sitemap.xml" } : {}),
  };
}
