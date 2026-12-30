export type Kind = "ey"|"roast"|"brew"|"cup";
export type Entry = {id:string; kind:Kind; title:string; payload:Record<string,unknown>};
export type Saved = Entry & {created_at:string};
export const kinds:Kind[];
export const MAX_RECORDS:number;
export const MAX_PAYLOAD_BYTES:number;
export function isRecordId(id:unknown):boolean;
export function validEntry(x:unknown):Entry;
