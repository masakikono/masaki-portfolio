export const THEME_KEY = "mk_portfolio_theme";
export function normalizeTheme(value) {
  return value === "light" || value === "dark" ? value : "system";
}
export function applyTheme(root, value) {
  const theme = normalizeTheme(value);
  if (theme === "system") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", theme);
  return theme;
}
// Static, allowlisted values only; nothing from storage is interpolated as script or HTML.
export const THEME_INIT = "(()=>{try{const v=localStorage.getItem('mk_portfolio_theme');if(v==='light'||v==='dark')document.documentElement.setAttribute('data-theme',v)}catch{}})();";
