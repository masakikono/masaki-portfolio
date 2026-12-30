export const kinds = ["ey","roast","brew","cup"];
export const MAX_RECORDS = 200;
export const MAX_PAYLOAD_BYTES = 16000;
export const isRecordId = id => typeof id === "string" && /^[a-zA-Z0-9_-]{1,110}$/.test(id);
export function validEntry(x){
  if(!x || typeof x !== "object" || Array.isArray(x) || Object.keys(x).sort().join(",")!=="id,kind,payload,title" ||
      !isRecordId(x.id) || !kinds.includes(x.kind) || typeof x.title!=="string" || !x.title.trim() || x.title.length>140 ||
      !x.payload || typeof x.payload!=="object" || Array.isArray(x.payload)) throw Error("invalid");
  const check=(v,depth=0)=>{
    if(depth>8) throw Error("invalid");
    if(v===null||typeof v==="boolean"||typeof v==="string"||(typeof v==="number"&&Number.isFinite(v))) return;
    if(!v||typeof v!=="object")throw Error("invalid");
    for(const [k,a] of Object.entries(v)){if(["__proto__","constructor","prototype"].includes(k)||k.length>100)throw Error("invalid");check(a,depth+1);}
  };
  check(x.payload);
  if(new TextEncoder().encode(JSON.stringify(x)).length>MAX_PAYLOAD_BYTES)throw Error("limit");
  return {id:x.id,kind:x.kind,title:x.title.trim(),payload:x.payload};
}
