export const legacyTextKeys = ["coffee","lot","origin","producer","process","variety","roastDate","cupDate","batch","fragrance","flavor","aftertaste","notes"] as const;
export const legacyRatingKeys = ["acidity","sweetness","body","clarity","preference"] as const;
// SCA 103/104 sensory dimensions. Legacy 1–5 values are kept separately.
export const sections = ["Fragrance","Aroma","Flavor","Aftertaste","Acidity","Sweetness","Mouthfeel"] as const;
export const intensityKeys = ["iFragrance","iAroma","iFlavor","iAftertaste","iAcidity","iSweetness","iMouthfeel"] as const;
export const affectiveKeys = ["aFragrance","aAroma","aFlavor","aAftertaste","aAcidity","aSweetness","aMouthfeel","aOverall"] as const;
export const cupCheckKeys = ["nonUniform","defective"] as const;
export const extraTextKeys = ["roastLevel","evaluator","purpose","aroma","acidityNotes","sweetnessNotes","mouthfeelNotes","orthonasal","retronasal","mainTastes","texture","affectiveNotes","defectNotes"] as const;
export const textKeys = [...legacyTextKeys,...extraTextKeys] as const;
export const ratingKeys = [...legacyRatingKeys,...intensityKeys,...affectiveKeys,...cupCheckKeys] as const;
export type TextKey = typeof textKeys[number];
export type RatingKey = typeof ratingKeys[number];
export type CupInput = Record<TextKey,string> & Record<RatingKey,number|null>;
export type Cup = CupInput & {id:string; createdAt:number; updatedAt:number};
export const legacyCsvKeys = ["coffee","lot","origin","producer","process","variety","roastDate","cupDate","batch","fragrance","flavor","aftertaste",...legacyRatingKeys,"notes"] as const;
export const csvKeys = [...legacyCsvKeys,...extraTextKeys,...intensityKeys,...affectiveKeys,...cupCheckKeys] as const;
export const storageKey = "mk-cup-journal-v1";
export const maxRecords = 500;
export const maxFile = 5_000_000;
export const today = () => new Date().toLocaleDateString("sv-SE", {timeZone:"Asia/Tokyo"});
export function limit(key:TextKey) { return key==="coffee"?120:["notes","affectiveNotes","defectNotes"].includes(key)?3000:["fragrance","flavor","aftertaste",...extraTextKeys].includes(key)?500:100; }
export const emptyCup = ():CupInput => ({...Object.fromEntries(textKeys.map(k=>[k,""])),...Object.fromEntries(ratingKeys.map(k=>[k,null])),cupDate:today()} as CupInput);
export const countCups = (mask:number) => Array.from({length:5},(_,i)=> (mask>>i)&1).reduce((a,b)=>a+b,0);
export function checksValid(r:CupInput) {
  const u=r.nonUniform,d=r.defective;
  return u!==null&&d!==null&&((d&u)===d||(d===31&&u===0))&&(!d||!!r.defectNotes.trim());
}
export function cvaScore(r:CupInput):number|null {
  if(!checksValid(r)||affectiveKeys.some(k=>r[k]===null)) return null;
  // SCA 104-2024 §5.5: 0.65625 × sum + 52.75 − 2u − 4d; nearest quarter point.
  return Math.round((0.65625*affectiveKeys.reduce((sum,k)=>sum+r[k]!,0)+52.75-2*countCups(r.nonUniform!)-4*countCups(r.defective!))*4)/4;
}
export const isLegacy=(r:CupInput)=>legacyRatingKeys.some(k=>r[k]!==null);

const validDate = (s:string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().slice(0,10) === s;
export function normalizeCup(value:unknown):CupInput {
  if (!value || typeof value !== "object") throw Error("invalid");
  const obj=value as Record<string,unknown>;
  const result=emptyCup();
  for(const k of textKeys) {
    const v=obj[k]??(extraTextKeys.includes(k as typeof extraTextKeys[number])?"":undefined);
    if(typeof v!=="string" || v.length>limit(k)) throw Error("invalid");
    result[k]=v.trim();
  }
  if(!result.coffee || !validDate(result.cupDate) || (result.roastDate && !validDate(result.roastDate))) throw Error("invalid");
  for(const k of ratingKeys) {
    const v=obj[k]===undefined&&!legacyRatingKeys.includes(k as typeof legacyRatingKeys[number])?null:obj[k];
    const intensity=intensityKeys.includes(k as typeof intensityKeys[number]), affective=affectiveKeys.includes(k as typeof affectiveKeys[number]), check=cupCheckKeys.includes(k as typeof cupCheckKeys[number]);
    if(v!==null && (typeof v!=="number" || !Number.isInteger(v) || v<(intensity||check?0:1) || v>(intensity?15:affective?9:check?31:5))) throw Error("invalid");
    result[k]=v as number|null;
  }
  return result;
}
export function parseStore(raw:string|null):Cup[] {
  if(raw===null) return [];
  if(raw.length>maxFile) throw Error("invalid");
  const rows:unknown=JSON.parse(raw);
  if(!Array.isArray(rows) || rows.length>maxRecords) throw Error("invalid");
  const ids=new Set<string>();
  return rows.map(r=>{
    if(!r || typeof r.id!=="string" || !/^[a-zA-Z0-9-]{1,80}$/.test(r.id) || ids.has(r.id) || !Number.isFinite(r.createdAt) || !Number.isFinite(r.updatedAt)) throw Error("invalid");
    ids.add(r.id);
    return {...normalizeCup(r),id:r.id,createdAt:r.createdAt,updatedAt:r.updatedAt};
  });
}
export const groupKey=(r:CupInput)=>JSON.stringify([r.coffee.toLowerCase().trim(),r.lot.toLowerCase().trim()]);
export const sortCups=(rows:Cup[])=>[...rows].sort((a,b)=>b.cupDate.localeCompare(a.cupDate)||b.createdAt-a.createdAt);
const formula=/^[\s\uFEFF]*[=+\-@]|^[\t\r\n]/;
export function exportCsv(rows:CupInput[]) {
  const encode=(v:string|number|null)=>{
    let s=String(v??"");
    if(formula.test(s)) s="'"+s;
    return '"'+s.replaceAll('"','""')+'"';
  };
  return "\uFEFF"+[csvKeys.join(","),...rows.map(r=>csvKeys.map(k=>encode(r[k])).join(","))].join("\r\n");
}
// RFC 4180-style CSV, including quoted commas, quotes, and line breaks.
export function parseCsv(raw:string):CupInput[] {
  if(raw.length>maxFile) throw Error("invalid");
  const s=raw.replace(/^\uFEFF/,"");
  const rows:string[][]=[]; let row:string[]=[], field="", state:"start"|"plain"|"quoted"|"after"="start";
  const endField=()=>{row.push(field);field="";state="start";if(row.length>csvKeys.length)throw Error("invalid");};
  const endRow=()=>{endField();if(row.some(x=>x!==""))rows.push(row);row=[];if(rows.length>maxRecords+1)throw Error("invalid");};
  for(let i=0;i<s.length;i++){
    const c=s[i];
    if(state==="quoted"){
      if(c==='"'){if(s[i+1]==='"'){field+='"';i++;}else state="after";}
      else field+=c;
      continue;
    }
    if(c===","){endField();continue;}
    if(c==="\r"||c==="\n"){if(c==="\r"&&s[i+1]==="\n")i++;endRow();continue;}
    if(c==='"'&&state==="start"){state="quoted";continue;}
    if(c==='"'||state==="after")throw Error("invalid");
    state="plain";field+=c;
  }
  if(state==="quoted")throw Error("invalid");
  if(field||row.length||state==="after")endRow();
  const header=rows.shift();
  if(!header||![legacyCsvKeys,csvKeys].some(keys=>header.length===keys.length&&keys.every(k=>header.includes(k)))||new Set(header).size!==header.length)throw Error("invalid");
  return rows.map(cells=>{
    if(cells.length!==header.length)throw Error("invalid");
    const data:Record<string,unknown>=Object.fromEntries(header.map((k,i)=>[k,cells[i]]));
    for(const k of ratingKeys){const n=data[k];data[k]=n===undefined||n===""?null:typeof n==="string"&&/^\d{1,2}$/.test(n)?Number(n):NaN;}
    return normalizeCup(data);
  });
}
export function mergeCups(existing:Cup[], incoming:CupInput[], makeId:()=>string, now:number):Cup[] {
  const result=[...existing];
  const signature=(r:CupInput)=>JSON.stringify(csvKeys.map(k=>r[k]));
  const seen=new Set(result.map(signature));
  for(const value of incoming){
    const r=normalizeCup(value), sig=signature(r);
    if(seen.has(sig))continue;
    if(result.length>=maxRecords)throw Error("limit");
    seen.add(sig);result.push({...r,id:makeId(),createdAt:now,updatedAt:now});
  }
  return sortCups(result);
}
