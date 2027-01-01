// An ownership tag is public metadata, never a Google password or API credential.
// Fail closed: only the explicitly approved production site can emit it.
export function googleVerification(env: {
  SITE_URL?: string;
  VERCEL?: string;
  STORK_GOOGLE_VERIFICATION?: string;
}): string | undefined {
  if (env.VERCEL || env.SITE_URL !== "https://masakikono-portfolio.pages.dev") return undefined;
  const value = env.STORK_GOOGLE_VERIFICATION;
  return value && value.length >= 20 && value.length <= 200 && !/[^A-Za-z0-9_-]/.test(value) ? value : undefined;
}
