import type { NextConfig } from "next";
import rakutenLinks from "./config/rakuten-links.json";
import { gearBuildMode, rakutenUrl } from "./src/lib/gear/rakuten.mjs";

const gearMode = gearBuildMode({
  vercel: process.env.VERCEL, site: process.env.SITE_URL,
  member: process.env.NEXT_PUBLIC_MEMBER_MODE, requested: process.env.NEXT_PUBLIC_GEAR_MODE,
});
const configuredLinks = gearMode === "live" ? Object.fromEntries(
  Object.entries(rakutenLinks).map(([id, url]) => [id, rakutenUrl(id, url)]).filter(([,url])=>url!==null)
) : {};


const nextConfig: NextConfig = {
  // The Cloudflare export sets SITE_URL. Keep the Vercel Hobby build personal.
  env: {
    NEXT_PUBLIC_GEAR_MODE: gearMode,
    NEXT_PUBLIC_RAKUTEN_LINKS: JSON.stringify(configuredLinks),
    // Never enable member accounts on Vercel Hobby or an unrelated deployment.
    NEXT_PUBLIC_MEMBER_MODE: process.env.VERCEL ? "disabled" :
      process.env.NEXT_PUBLIC_MEMBER_MODE === "demo" ? "demo" :
      process.env.NEXT_PUBLIC_MEMBER_MODE === "live" &&
        ["https://masakikono-portfolio.pages.dev", "https://stork-members-test.masakikono-portfolio.pages.dev"].includes(process.env.SITE_URL || "")
        ? "live" : "disabled",
    NEXT_PUBLIC_SERVICES:
      process.env.NODE_ENV === "development" ||
      (process.env.SITE_URL === "https://masakikono-portfolio.pages.dev" && !process.env.VERCEL)
        ? "enabled"
        : "disabled",
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
    ],
  },
};

export default nextConfig;

