type Lang = "ja"|"en";
type Env = Record<string,string|undefined>;
export const canonicalOrigin: string;
export function isCloudflareProduction(env: Env): boolean;
export function isPublicBuild(env: Env): boolean;
export function guidePath(slug: string, lang?: Lang): string;
export function guideLocation(path?: string|null): {lang:Lang;slug:string}|null;
export function guideAlternates(slug: string, lang: Lang): {canonical:string;languages:{ja:string;en:string;"x-default":string}};
