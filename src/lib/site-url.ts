const DEFAULT_SITE_URL = "https://masaki-portfolio.vercel.app";

export function resolveSiteUrl(value = process.env.SITE_URL): string {
  const url = new URL(value?.trim() || DEFAULT_SITE_URL);
  if (url.protocol !== "https:" || url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
    throw new Error("SITE_URL must be an HTTPS origin without credentials, path, query or fragment");
  }
  return url.origin;
}

export const SITE_URL = resolveSiteUrl();
