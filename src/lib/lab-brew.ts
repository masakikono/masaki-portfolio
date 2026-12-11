export function calculateBrew(dose:number, ratio:number, pours:number, bloom:number) {
 if(!Number.isFinite(dose)||dose<8||dose>24||!Number.isFinite(ratio)||ratio<15||ratio>17||![3,4,5].includes(pours)||!Number.isFinite(bloom)||bloom<2||bloom>2.5) throw new RangeError("Invalid recipe");
 const total=Math.round(dose*ratio*10), first=Math.round(dose*bloom*10), half=Math.round(total/2);
 const n=pours-2, remaining=total-half, each=Math.floor(remaining/n);
 const units=[first,half-first,...Array.from({length:n},(_,i)=>i===n-1?remaining-each*(n-1):each)];
 let sum=0;
 return {total:total/10,rows:units.map(u=>({amount:u/10,cumulative:(sum+=u)/10}))};
}
