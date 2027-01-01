export const productionOrigin: string;
export const gearIds: readonly string[];
export function rakutenUrl(id: string, raw: unknown): string | null;
export function gearBuildMode(input: {vercel?:string; site?:string; member?:string; requested?:string}): "live" | "preview" | "disabled";
export function showRakuten(input: {mode?:string; demo:boolean; membersEnabled:boolean; origin:string; signedIn:boolean|null; id:string; url:unknown}): boolean;
