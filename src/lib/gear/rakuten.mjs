export const productionOrigin = "https://masakikono-portfolio.pages.dev";
export const gearIds = ["neo", "switch", "aeropress", "silk"];
const expectedItem = Object.freeze({
  neo: "https://item.rakuten.co.jp/hario-onlinestore/vdn-b/",
  switch: "https://item.rakuten.co.jp/hario-onlinestore/v_39631501164622/",
  aeropress: "https://item.rakuten.co.jp/greenzone/101024202010/",
  silk: "https://item.rakuten.co.jp/kigu-coffee/beandy-dripper/",
});
// Preserve the exact supplied URL; validate, never rebuild or append user information.
export function rakutenUrl(id, raw) {
  if (!gearIds.includes(id) || typeof raw !== "string" || !raw.startsWith("https://hb.afl.rakuten.co.jp/ichiba/") || raw.length > 2048 || /[\s<>"'\\]/.test(raw)) return null;
  try {
    const u = new URL(raw);
    if (u.origin !== "https://hb.afl.rakuten.co.jp" || u.username || u.password || u.hash ||
        !/^\/ichiba\/(?:[0-9a-f]{8}\.){3}[0-9a-f]{8}\/$/.test(u.pathname)) return null;
    const keys = [...u.searchParams.keys()];
    if (keys.length !== 3 || new Set(keys).size !== 3 || keys.some(k=>!["pc","link_type","ut"].includes(k))) return null;
    if (u.searchParams.get("pc") !== expectedItem[id] || u.searchParams.get("link_type") !== "text" ||
        !/^[A-Za-z0-9_+\/-]+={0,2}$/.test(u.searchParams.get("ut") || "")) return null;
    return raw;
  } catch { return null; }
}
export function gearBuildMode({vercel, site, member, requested}) {
  if (vercel) return "disabled";
  if (member === "live" && requested === "live" && site === productionOrigin) return "live";
  if (member === "demo" && requested === "preview") return "preview";
  return "disabled";
}
export function showRakuten({mode, demo, membersEnabled, origin, signedIn, id, url}) {
  if (!membersEnabled || signedIn !== false) return false;
  if (mode === "preview") return demo && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
  return mode === "live" && !demo && origin === productionOrigin && rakutenUrl(id, url) !== null;
}
