import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The Cloudflare export sets SITE_URL. Keep the Vercel Hobby build personal.
  env: {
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
