export type Theme = "system" | "light" | "dark";
export const THEME_KEY: string;
export function normalizeTheme(value: unknown): Theme;
export function applyTheme(root: HTMLElement, value: unknown): Theme;
export const THEME_INIT: string;
