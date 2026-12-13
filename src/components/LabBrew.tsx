"use client";
import {useState,useId} from "react";
import {calculateBrew} from "@/lib/lab-brew";
export default function LabBrew({locale}:{locale:"ja"|"en"}){
 const ja=locale==="ja", id=useId();
 const [dose,D]=useState(15),[ratio,R]=useState(16),[pours,P]=useState(4),[bloom,B]=useState(2);
 const [copyStatus,S]=useState("");
 const result=calculateBrew(dose,ratio,pours,bloom);
 return <section className="space-y-5 bg-white border border-[#9CA3AF] p-4 sm:p-6" data-testid="lab-brew">
 <h2 className="text-xl font-semibold">{ja?"抽出レシピ計算機":"Brew recipe calculator"}</h2>
 <figure><svg viewBox="0 0 300 100" className="w-full" role="img" aria-labelledby={id+"-diagram"}><title id={id+"-diagram"}>{ja?"浸漬、透過、調整の模式図":"Schematic: immersion, percolation, adjustment"}</title>{[50,150,250].map((x,i)=><g key={x}><path d={`M${x-30} 12 L${x-8} 65 H${x+8} L${x+30} 12`} fill="none" stroke="#142438" strokeWidth="2"/><path d={`M${x-20} 36 H${x+20} L${x+8} 65 H${x-8} Z`} fill={i===0?"#527c9d":"#96704d"}/><rect x={x-15} y="65" width="30" height="5" fill="#B49A68"/>{i>0&&<path d={`M${x} 73 v8`} stroke="#142438" strokeWidth="2"/>}<text x={x} y="95" textAnchor="middle" fontSize="10" fill="#142438">{(ja?["浸漬","透過","調整"]:["Immersion","Percolation","Adjustment"])[i]}</text></g>)}</svg><figcaption className="text-sm text-[#50545A]">{ja?"説明用の模式図":"Illustrative schematic"}</figcaption></figure>
 <div className="grid gap-4 sm:grid-cols-2">{[{key:"dose",label:ja?"粉量 (g)":"Coffee (g)",value:dose,values:Array.from({length:17},(_,i)=>i+8),set:D},{key:"ratio",label:ja?"抽出比率":"Water ratio",value:ratio,values:[15,16,50/3,17],set:R},{key:"pours",label:ja?"注湯回数":"Pours",value:pours,values:[3,4,5],set:P},{key:"bloom",label:ja?"蒸らし倍率":"Bloom multiplier",value:bloom,values:[2,2.1,2.2,2.3,2.4,2.5],set:B}].map(f=><label key={f.key} className="grid gap-1">{f.label}<select data-testid={f.key} className="rounded border border-[#64748B] bg-white p-2 text-[#142438]" value={f.value} onChange={e=>f.set(Number(e.target.value))}>{f.values.map(v=><option key={v} value={v}>{Number(v.toFixed(2))}</option>)}</select></label>)}</div>
 <p aria-live="polite">{ja?"総湯量":"Total water"}: <strong data-testid="brew-total">{result.total.toFixed(1)} g</strong></p>
 <table className="w-full text-sm"><thead><tr>{(ja?["投","湯量 (g)","累計 (g)"]:["Pour","Water (g)","Total (g)"]).map(t=><th key={t} scope="col" className="text-left">{t}</th>)}</tr></thead><tbody>{result.rows.map((r,i)=><tr key={i}><th scope="row" className="text-left">{i+1}</th><td>{r.amount.toFixed(1)}</td><td>{r.cumulative.toFixed(1)}</td></tr>)}</tbody></table>
 <button type="button" className="border border-[#142438] px-4 py-2 mr-2 hover:bg-[#F8F7F3]" onClick={()=>{D(15);R(16);P(4);B(2)}}>{ja?"リセット":"Reset recipe"}</button>
 <button type="button" className="border border-[#142438] px-4 py-2 mr-2 hover:bg-[#F8F7F3]" onClick={async()=>{try{await navigator.clipboard.writeText([ja?"抽出レシピ":"Brew recipe",`Coffee: ${dose} g`,`Water: ${result.total} g`,`Ratio: 1:${ratio.toFixed(2)}`,...result.rows.map((r,i)=>`${i+1}: ${r.amount.toFixed(1)} g / ${r.cumulative.toFixed(1)} g`)].join("\n"));S(ja?"コピーしました":"Copied")}catch{S(ja?"コピーできませんでした":"Copy failed")}}}>{ja?"レシピをコピー":"Copy recipe"}</button>
 <p role="status">{copyStatus}</p>
 <p className="text-sm text-[#50545A]">{ja?"計算上の参考値です。器具の容量と抽出条件を確認してください。":"Calculated reference only. Check brewer capacity and brewing conditions."}</p>
 </section>
}
