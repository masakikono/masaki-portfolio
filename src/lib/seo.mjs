// Stable public search identity. Deployment URLs are not trusted as canonical inputs.
export const canonicalOrigin = "https://masakikono-portfolio.pages.dev";
export const isCloudflareProduction = ({ SITE_URL, VERCEL }) => !VERCEL && SITE_URL === canonicalOrigin;
export const isPublicBuild = env => isCloudflareProduction(env) || (!!env.VERCEL && env.VERCEL_ENV === "production");
export const guidePath = (slug, lang = "en") => (lang === "ja" ? "/ja" : "") + "/insights/coffee/" + slug;
export const guideLocation = path => {
  const m = /^\/(ja\/)?insights\/coffee\/([a-z0-9-]+)\/?$/.exec(path ?? "");
  return m ? {lang:m[1] ? "ja" : "en", slug:m[2]} : null;
};
export const guideAlternates = (slug, lang) => ({
  canonical: guidePath(slug, lang),
  languages: {ja: guidePath(slug,"ja"), en: guidePath(slug,"en"), "x-default": guidePath(slug,"en")},
});
