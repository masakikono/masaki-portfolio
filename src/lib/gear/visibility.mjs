// Only explicitly configured direct affiliate product URLs; never add user IDs or tracking data.
export function affiliateUrl(raw) {
  if (typeof raw !== 'string' || !raw || raw.length > 2048) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== 'https:' || url.username || url.password || url.port || url.hash) return null;
    if (url.hostname !== 'www.amazon.co.jp' && url.hostname !== 'amazon.co.jp') return null;
    if (!/^\/(?:dp|gp\/product)\/[A-Z0-9]{10}\/?$/.test(url.pathname)) return null;
    if ([...url.searchParams.keys()].some(k => k !== 'tag')) return null;
    if (url.searchParams.getAll('tag').length !== 1 || !/^[A-Za-z0-9_-]{1,80}$/.test(url.searchParams.get('tag') ?? '')) return null;
    return url.toString();
  } catch { return null; }
}
export function showGear({mode, demo, membersEnabled, origin, signedIn, url}) {
  if (!membersEnabled || signedIn !== false) return false;
  if (mode === 'preview') return demo && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
  return mode === 'live' && !demo && origin === 'https://masakikono-portfolio.pages.dev' && affiliateUrl(url) !== null;
}
