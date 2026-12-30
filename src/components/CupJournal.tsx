"use client";
import MemberSave from "@/components/MemberSave";
import { useEffect, useMemo, useRef, useState, type FormEvent, type ChangeEvent } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Plus, Download, Upload, Search, Pencil, Trash2, Copy, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { type Cup, type CupInput, type TextKey, type RatingKey, emptyCup, exportCsv, groupKey, limit, maxFile, maxRecords, mergeCups, normalizeCup, parseCsv, parseStore, legacyRatingKeys, intensityKeys, affectiveKeys, cupCheckKeys, cvaScore, checksValid, isLegacy, countCups, sortCups, storageKey, today } from "@/lib/cup-journal";

const fieldLabels:Record<TextKey|RatingKey,[string,string]> = {
  coffee:["豆の名前","Coffee name"],lot:["ロット・識別名","Lot / ID"],origin:["産地","Origin"],producer:["生産者","Producer"],process:["精製","Process"],variety:["品種","Variety"],
  cupDate:["カッピング日","Cupping date"],roastDate:["焙煎日","Roast date"],batch:["バッチ / プロファイル","Batch / profile"],
  fragrance:["フレグランス（乾）","Fragrance (dry)"],flavor:["フレーバー","Flavor"],aftertaste:["余韻","Aftertaste"],notes:["メモ","Notes"],
  acidity:["旧・酸の強さ","Legacy acidity"],sweetness:["旧・甘さ","Legacy sweetness"],body:["旧・質感","Legacy body"],clarity:["旧・明瞭さ","Legacy clarity"],preference:["旧・好み","Legacy preference"],
  roastLevel:["焙煎度","Roast level"],evaluator:["評価者","Evaluator"],purpose:["評価目的","Purpose"],aroma:["アロマ（湿）","Aroma (wet)"],acidityNotes:["酸味の特徴","Acidity character"],sweetnessNotes:["甘さの特徴","Sweetness character"],mouthfeelNotes:["口当たりの特徴","Mouthfeel character"],
  orthonasal:["鼻から感じる香り","Orthonasal descriptors"],retronasal:["口から鼻に抜ける香味","Retronasal descriptors"],mainTastes:["主な味覚","Main tastes"],texture:["口当たりの分類","Texture descriptors"],affectiveNotes:["品質評価メモ","Quality notes"],defectNotes:["欠点の種類・内容","Defect description"],
  iFragrance:["フレグランス","Fragrance"],iAroma:["アロマ","Aroma"],iFlavor:["フレーバー","Flavor"],iAftertaste:["余韻","Aftertaste"],iAcidity:["酸味","Acidity"],iSweetness:["甘さ","Sweetness"],iMouthfeel:["口当たり","Mouthfeel"],
  aFragrance:["フレグランス","Fragrance"],aAroma:["アロマ","Aroma"],aFlavor:["フレーバー","Flavor"],aAftertaste:["余韻","Aftertaste"],aAcidity:["酸味","Acidity"],aSweetness:["甘さ","Sweetness"],aMouthfeel:["口当たり","Mouthfeel"],aOverall:["総合評価","Overall"],
  nonUniform:["不均一なカップ数","Non-uniform cups"],defective:["欠点のあるカップ数","Defective cups"],
};
const btn="inline-flex min-h-11 items-center justify-center gap-2 px-4 py-2 rounded-lg border border-white/15 text-sm text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#daa520] disabled:opacity-40 disabled:cursor-not-allowed";
const primary="inline-flex min-h-11 items-center justify-center gap-2 px-5 py-2 rounded-lg bg-[#daa520] text-[#050a15] font-semibold text-sm hover:bg-[#e5b844] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-40 disabled:cursor-not-allowed";
const fieldClass="block w-full min-w-0 rounded-lg border border-white/15 bg-[#050a15] px-3 py-2.5 text-white text-base placeholder:text-neutral-500 focus:outline-2 focus:outline-[#daa520]";
const panel="rounded-2xl border border-white/10 bg-[#0a1525] p-5 md:p-7";
const flavorHints=[["シトラス","Citrus"],["ベリー","Berry"],["ストーンフルーツ","Stone fruit"],["フローラル","Floral"],["ハーバル","Herbal"],["チョコレート","Chocolate"],["ナッツ","Nuts"],["スパイス","Spice"]];
export default function CupJournal(){
  const {lang}=useLanguage(), jp=lang==="ja";
  const tr=(ja:string,en:string)=>jp?ja:en;
  const label=(k:TextKey|RatingKey)=>fieldLabels[k][jp?0:1];
  const [records,setRecords]=useState<Cup[]>([]);
  const [ready,setReady]=useState(false);
  const [problem,setProblem]=useState(false);
  const [feedback,setFeedback]=useState<{type:"error"|"ok"; key:"storage"|"invalid"|"saved"|"removed"|"imported"|"limit"|"stale";count?:number}|null>(null);
  const [tab,setTab]=useState<"journal"|"compare"|"guide">("journal");
  const [assessment,setAssessment]=useState<"descriptive"|"affective">("descriptive");
  const [draft,setDraft]=useState<CupInput|null>(null);
  const [editing,setEditing]=useState<Cup|null>(null);
  const [query,setQuery]=useState("");
  const [group,setGroup]=useState("all");
  const [selected,setSelected]=useState<string[]>([]);
  const [detail,setDetail]=useState<string|null>(null);
  const [deleteId,setDeleteId]=useState<string|null>(null);
  const [importRows,setImportRows]=useState<CupInput[]|null>(null);
  const fileRef=useRef<HTMLInputElement>(null);
  const editorRef=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const load=()=>{try{setRecords(sortCups(parseStore(localStorage.getItem(storageKey))));setProblem(false);}catch{setProblem(true);}};
    load();setReady(true);
    const listener=(e:StorageEvent)=>{if(e.key===storageKey||e.key===null)load();};
    window.addEventListener("storage",listener);return()=>window.removeEventListener("storage",listener);
  },[]);
  useEffect(()=>{if(draft)editorRef.current?.scrollIntoView({behavior:"smooth",block:"start"});},[!!draft]);
  const groups=useMemo(()=>{
    const m=new Map<string,{name:string;count:number}>();
    for(const r of records){const k=groupKey(r);m.set(k,{name:r.coffee+(r.lot?" · "+r.lot:""),count:(m.get(k)?.count??0)+1});}
    return [...m.entries()];
  },[records]);
  const visible=records.filter(r=>(group==="all"||groupKey(r)===group)&&Object.values(r).join(" ").toLowerCase().includes(query.toLowerCase().trim()));
  const compare=selected.map(id=>records.find(r=>r.id===id)).filter((r):r is Cup=>!!r);
  const read=()=>parseStore(localStorage.getItem(storageKey));
  const persist=(next:Cup[])=>{
    const value=JSON.stringify(next);if(value.length>maxFile||next.length>maxRecords)throw Error("limit");
    localStorage.setItem(storageKey,value);setRecords(sortCups(next));
  };
  const fail=(e:unknown)=>setFeedback({type:"error",key:e instanceof Error&&["invalid","limit","stale"].includes(e.message)?e.message as "invalid"|"limit"|"stale":"storage"});
  const begin=(r?:Cup,repeat=false)=>{
    const base=r?normalizeCup(r):emptyCup();
    setEditing(r&&!repeat?r:null);setDraft(repeat?{...emptyCup(),coffee:base.coffee,lot:base.lot,origin:base.origin,producer:base.producer,process:base.process,variety:base.variety,roastDate:base.roastDate,batch:base.batch,roastLevel:base.roastLevel,evaluator:base.evaluator,purpose:base.purpose}:base);setAssessment("descriptive");
    setDetail(null);setTab("journal");setFeedback(null);
  };
  const put=<K extends keyof CupInput>(k:K,v:CupInput[K])=>setDraft(old=>old?{...old,[k]:v}:old);
  function save(e:FormEvent){
    e.preventDefault();if(!draft)return;
    try {
      const value=normalizeCup(draft), current=read(), now=Date.now();
      if(editing&&current.find(r=>r.id===editing.id)?.updatedAt!==editing.updatedAt)throw Error("stale");
      const next=editing?current.map(r=>r.id===editing.id?{...r,...value,updatedAt:now}:r):[...current,{...value,id:crypto.randomUUID(),createdAt:now,updatedAt:now}];
      persist(next);setDraft(null);setEditing(null);setQuery("");setGroup("all");setFeedback({type:"ok",key:"saved"});
    }catch(e){fail(e);}
  }
  function remove(id:string){
    try{persist(read().filter(r=>r.id!==id));setSelected(v=>v.filter(x=>x!==id));setDeleteId(null);setDetail(null);setFeedback({type:"ok",key:"removed"});}catch(e){fail(e);}
  }
  function download(){
    const url=URL.createObjectURL(new Blob([exportCsv(records)],{type:"text/csv;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="cup-journal-"+today()+".csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  async function importFile(e:ChangeEvent<HTMLInputElement>){
    const file=e.target.files?.[0];e.target.value="";if(!file)return;
    try{if(file.size>maxFile)throw Error("limit");setImportRows(parseCsv(await file.text()));setFeedback(null);}catch(e){fail(e);}
  }
  function applyImport(){
    if(!importRows)return;
    try{const current=read(),next=mergeCups(current,importRows,()=>crypto.randomUUID(),Date.now());persist(next);setFeedback({type:"ok",key:"imported",count:next.length-current.length});setImportRows(null);setGroup("all");setQuery("");}catch(e){fail(e);}
  }
  const status=feedback&&({
    storage:tr("保存できませんでした。ブラウザの保存容量・設定を確認してください。記録は上書きしていません。","Could not access storage. Check browser settings or capacity. Existing records have not been overwritten."),
    invalid:tr("入力内容またはCSVの形式を確認してください。","Check the input or CSV format."),
    saved:tr("記録を保存しました。","Record saved."),
    removed:tr("記録を削除しました。","Record deleted."),
    imported:tr(feedback.count+"件を追加しました（重複はスキップ）。","Imported "+feedback.count+" records (duplicates skipped)."),
    limit:tr("保存上限（500件・5 MB）を超えています。CSVに出力してから整理してください。","Storage limit (500 records / 5 MB) exceeded. Export CSV before clearing records."),
    stale:tr("別のタブで記録が変更されました。編集をやり直してください。","The record changed in another tab. Reopen it to edit."),
  }[feedback.key]);
  const textField=(k:TextKey, multiline=false)=>{
    if(!draft)return null;
    const props={value:draft[k],onChange:(e:ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>put(k,e.target.value),className:fieldClass,maxLength:limit(k),required:k==="coffee"||k==="cupDate"};
    return <label key={k} className="block min-w-0 text-sm text-neutral-300 space-y-2"><span>{label(k)} {props.required&&<span className="text-[#daa520]">*</span>}</span>{multiline?<textarea {...props} rows={k==="notes"?4:2}/>:<input {...props} type={k.endsWith("Date")?"date":"text"}/>}</label>;
  };
  const display=(r:Cup,k:TextKey|RatingKey)=>r[k]===null||r[k]===""?"—":typeof r[k]==="number"?(cupCheckKeys.includes(k as typeof cupCheckKeys[number])?String(countCups(r[k] as number)):r[k]+" / "+(intensityKeys.includes(k as typeof intensityKeys[number])?15:affectiveKeys.includes(k as typeof affectiveKeys[number])?9:5)):String(r[k]);
  const compareLabel=(k:TextKey|RatingKey)=>intensityKeys.includes(k as typeof intensityKeys[number])?tr("強度 · ","Intensity · ")+label(k):affectiveKeys.includes(k as typeof affectiveKeys[number])?tr("品質 · ","Quality · ")+label(k):label(k);
  const ratingSelect=(k:RatingKey,max:number,min:number)=>draft&&<label key={k} className="flex items-center justify-between gap-3 py-2 border-b border-white/10"><span className="text-sm">{label(k)}</span><select aria-label={label(k)} value={draft[k]??""} onChange={e=>put(k,e.target.value===""?null:Number(e.target.value))} className={fieldClass+" !w-32"}><option value="">{tr("未評価","Not rated")}</option>{Array.from({length:max-min+1},(_,i)=>i+min).map(n=><option key={n} value={n}>{n} / {max}</option>)}</select></label>;
  const tags=(k:TextKey,items:string[][],max?:number)=>draft&&<div className="flex flex-wrap gap-2">{items.map(([ja,en])=>{const values=draft[k].split(", ").filter(Boolean),active=values.includes(en);return <button key={en} type="button" aria-pressed={active} className={btn+" !min-h-9 !px-3"+(active?" !border-[#daa520] !text-[#daa520]":"")} disabled={!active&&max!==undefined&&values.length>=max} onClick={()=>put(k,(active?values.filter(x=>x!==en):[...values,en]).join(", "))}>{tr(ja,en)}</button>})}</div>;
  const cata=[...flavorHints,["ロースト","Roasted"],["甘い香り","Sweet aromatics"],["発酵・酸っぱい香り","Sour / fermented"],["青い・植物的","Green / vegetal"],["土・木・その他","Earthy / woody / other"]];
  const scoreText=(r:CupInput)=>cvaScore(r)?.toFixed(2)??"—";

  const details=records.find(r=>r.id===detail);
  return <main className="flex-1 bg-[#050a15] pt-28 pb-24 px-4 sm:px-6 text-white">
    <div className="max-w-5xl mx-auto">
      <Link href="/coffee-tools" className="inline-flex items-center gap-2 text-sm text-neutral-300 hover:text-[#daa520] mb-8"><ArrowLeft size={16}/>{tr("Coffee Toolsに戻る","Back to Coffee Tools")}</Link>
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8">
        <div><p className="text-[#daa520] text-xs tracking-widest mb-3">CUPPING JOURNAL</p><h1 className="text-4xl md:text-5xl font-light tracking-tight">CUP JOURNAL</h1><p className="mt-4 text-neutral-300 leading-relaxed">{tr("CVAの記述評価と品質評価を分けて記録し、焙煎ごとに比較できます。","Record CVA descriptive and affective assessments separately, then compare tastings.")}</p></div>
        <button className={primary+" shrink-0"} disabled={!ready||problem} onClick={()=>begin()}><Plus size={18}/>{tr("新しい記録","New entry")}</button>
      </header>
      <div className="mb-6 rounded-xl border border-[#daa520]/25 bg-[#daa520]/5 px-4 py-3 text-sm text-neutral-200 leading-relaxed">{tr("記録はこのブラウザ内に保存され、会員保存を選ばない限り外部に送信されません。端末やCloudflare・Vercel間では同期しません。履歴を消す前にCSVでバックアップしてください。","Records stay in this browser unless you explicitly save to your member journal. Devices and site domains do not sync. Export a CSV backup before clearing browser data.")}</div>
      {problem&&<p role="alert" className="text-red-300 mb-4">{tr("保存データを読み込めません。上書きを避けるため編集を停止しています。","Stored data could not be read. Editing is disabled to prevent overwriting it.")}</p>}
      {feedback&&<div role={feedback.type==="error"?"alert":"status"} className={`mb-4 border rounded-lg p-3 text-sm ${feedback.type==="error"?"border-red-400/50 text-red-200":"border-emerald-400/40 text-emerald-200"}`}>{status}</div>}
      <nav aria-label={tr("カッピングメニュー","Journal views")} className="flex flex-wrap gap-2 mb-8 border-b border-white/10 pb-3">
        {([["journal",tr("記録一覧","Journal")],["compare",tr("比較","Compare")+" ("+compare.length+"/2)"],["guide",tr("使い方","Guide")]] as const).map(([k,title])=><button key={k} className={btn+(tab===k?" !border-[#daa520] !text-[#daa520]":"")} aria-pressed={tab===k} onClick={()=>setTab(k)}>{title}</button>)}
      </nav>
      {tab==="journal"&&<>
        <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-6">{[[records.length,tr("記録","Entries")],[groups.length,tr("豆・ロット","Coffee lots")],[groups.filter(([,v])=>v.count>=2).length,tr("再評価した豆","Repeat lots")]].map(([n,name])=><div key={name} className="rounded-xl border border-white/10 bg-[#0a1525] p-3 sm:p-5"><div className="text-3xl text-[#daa520] tabular-nums">{n}</div><div className="mt-2 text-sm text-neutral-300">{name}</div></div>)}</div>
        {draft&&<div ref={editorRef} className={panel+" mb-8 scroll-mt-24"}>
          <h2 className="text-2xl mb-5">{editing?tr("記録を編集","Edit tasting"):tr("今日のカップを記録","New tasting")}</h2>
          <form onSubmit={save} className="space-y-7">
            <section><h3 className="text-[#daa520] text-sm font-semibold mb-3">{tr("サンプル情報","Sample information")}</h3><div className="grid sm:grid-cols-2 gap-4">{textField("coffee")}{textField("cupDate")}</div><details className="mt-4"><summary className="cursor-pointer text-sm text-neutral-300">{tr("詳細情報（任意）","More sample details (optional)")}</summary><div className="grid sm:grid-cols-2 gap-4 mt-4">{(["lot","origin","producer","process","variety","roastDate","batch","roastLevel","evaluator","purpose"] as TextKey[]).map(k=>textField(k))}</div></details></section>
            <section className="border-t border-white/10 pt-5">
              <div className="grid grid-cols-2 gap-2 mb-5">{([["descriptive",tr("記述評価","Descriptive"),"SCA 103"],["affective",tr("品質評価","Affective"),"SCA 104"]] as const).map(([key,title,standard])=><button key={key} type="button" aria-pressed={assessment===key} className={btn+" !flex-col !gap-1 !py-3"+(assessment===key?" !border-[#daa520] !text-[#daa520]":"")} onClick={()=>setAssessment(key)}><span>{title}</span><span className="text-xs">{standard}</span></button>)}</div>
              {assessment==="descriptive"?<div className="space-y-4">
                <h3 className="text-lg text-white">{tr("香味の強さを記録","Record sensory intensity")}</h3><p className="text-sm text-neutral-400">{tr("0＝感じない、15＝非常に強い。好みや品質とは別に評価します。","0 = not perceived, 15 = very strong. Rate intensity independently of quality.")}</p>
                <div className="grid sm:grid-cols-2 gap-x-6">{intensityKeys.map(k=>ratingSelect(k,15,0))}</div>
                <details className="rounded-lg border border-white/10 p-4"><summary className="cursor-pointer text-neutral-200">{tr("香味の分類・記述（任意）","Descriptors and tasting notes (optional)")}</summary><div className="space-y-4 mt-4">
                <p className="text-sm text-neutral-300">{label("orthonasal")}</p>{tags("orthonasal",cata)}<div className="grid sm:grid-cols-2 gap-3">{textField("fragrance",true)}{textField("aroma",true)}</div>
                <p className="text-sm text-neutral-300">{label("retronasal")}</p>{tags("retronasal",cata)}<div className="grid sm:grid-cols-2 gap-3">{textField("flavor",true)}{textField("aftertaste",true)}</div>
                <p className="text-sm text-neutral-300">{tr("主な味覚（最大2つ）","Main tastes (up to two)")}</p>{tags("mainTastes",[["塩味","Salty"],["酸味","Sour"],["甘味","Sweet"],["苦味","Bitter"],["うま味","Umami"]],2)}
                {textField("acidityNotes",true)}{textField("sweetnessNotes",true)}<p className="text-sm text-neutral-300">{label("texture")}</p>{tags("texture",[["ざらつき","Rough"],["油分","Oily"],["なめらか","Smooth"],["収れん・乾き","Mouth-drying"],["金属的","Metallic"]])}{textField("mouthfeelNotes",true)}</div></details>
                <button type="button" className={btn+" w-full"} onClick={()=>setAssessment("affective")}>{tr("品質評価へ進む","Continue to affective assessment")}</button>
              </div>:<div className="space-y-4">
                <h3 className="text-lg text-white">{tr("品質の印象を評価","Rate impression of quality")}</h3><p className="text-sm text-neutral-400">{tr("1＝非常に低い、5＝中立、9＝非常に高い。個人または対象市場の品質の印象です。","1 = very low, 5 = neutral, 9 = very high. Rate your own or target market's quality impression.")}</p>
                <div className="grid sm:grid-cols-2 gap-x-6">{affectiveKeys.map(k=>ratingSelect(k,9,1))}</div>
                <div className="rounded-xl border border-white/10 p-4 space-y-3"><h4 className="font-medium">{tr("5カップの均一性・欠点確認","Five-cup uniformity and defect check")}</h4>
                  <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={draft.nonUniform!==null&&draft.defective!==null} onChange={e=>{const on=e.target.checked;setDraft(old=>old?{...old,nonUniform:on?0:null,defective:on?0:null}:old);}}/>{tr("5カップを確認した","I assessed five cups")}</label>
                  {draft.nonUniform!==null&&draft.defective!==null&&<>{cupCheckKeys.map(k=><div key={k} className="flex flex-wrap items-center justify-between gap-2"><span className="text-sm">{label(k)}: {countCups(draft[k]!)}</span><div role="group" aria-label={label(k)} className="flex gap-1">{[0,1,2,3,4].map(i=><button key={i} type="button" aria-label={label(k)+" "+(i+1)} aria-pressed={!!(draft[k]!&(1<<i))} onClick={()=>put(k,draft[k]!^(1<<i))} className={btn+" !px-0 !w-10"+(draft[k]!&(1<<i)?" !bg-[#daa520] !text-[#050a15]":"")}>{i+1}</button>)}</div></div>)}{textField("defectNotes",true)}{!checksValid(draft)&&<p className="text-sm text-amber-300">{tr("欠点カップは原則不均一にも選択し、欠点の内容を記録してください（全5杯同じ欠点の場合は例外）。","Mark defective cups also as non-uniform and describe the defects (except when all five have the same defect).")}</p>}</>}
                </div>
                <div className="rounded-xl border border-[#daa520]/40 p-4 flex flex-wrap justify-between items-center gap-4"><div><p className="text-sm text-neutral-300">CVA Affective Score</p><p className="text-xs text-neutral-400 mt-1">{tr("全8項目と5杯確認完了で算出・0.25点刻み","All 8 ratings and five-cup check required · 0.25-point increments")}</p></div><div className="text-3xl text-[#daa520] tabular-nums">{scoreText(draft)} <span className="text-sm">/ 100</span></div></div>
                {textField("affectiveNotes",true)}
              </div>}
              {isLegacy(draft)&&<p className="mt-4 text-sm text-neutral-400">{tr("旧1〜5評価は記録に保持します。CVAへの自動換算はしません。","Legacy 1–5 ratings are retained, not converted into CVA ratings.")}</p>}
            </section>
            {textField("notes",true)}
            <div className="flex flex-wrap gap-3 justify-end"><button type="button" className={btn} onClick={()=>{setDraft(null);setEditing(null);}}>{tr("キャンセル","Cancel")}</button><button type="submit" className={primary} disabled={problem}><Check size={17}/>{tr("記録を保存","Save record")}</button></div>
          </form>
        </div>}
        <div className="flex flex-wrap gap-3 justify-between items-center mb-4"><h2 className="text-xl">{tr("カッピング記録","Cupping records")}</h2><div className="flex flex-wrap gap-2"><button className={btn} disabled={!records.length} onClick={download}><Download size={16}/>CSV {tr("出力","export")}</button><button className={btn} disabled={!ready||problem} onClick={()=>fileRef.current?.click()}><Upload size={16}/>CSV {tr("取込","import")}</button><input ref={fileRef} type="file" accept=".csv,text/csv" className="hidden" onChange={importFile}/></div></div>
        {importRows&&<div className={panel+" mb-4"}><p>{tr(importRows.length+"件を確認しました。現在の記録を残したまま追加します。","Found "+importRows.length+" entries. Import will merge with current records.")}</p><div className="flex gap-3 mt-4"><button className={primary} onClick={applyImport}>{tr("追加する","Import records")}</button><button className={btn} onClick={()=>setImportRows(null)}>{tr("キャンセル","Cancel")}</button></div></div>}
        <div className="flex flex-col sm:flex-row gap-3 mb-5"><label className="flex flex-1 items-center gap-2 rounded-lg border border-white/15 px-3"><Search size={17} className="text-neutral-400"/><input aria-label={tr("記録を検索","Search records")} value={query} onChange={e=>setQuery(e.target.value)} className="w-full bg-transparent py-3 outline-none text-base" placeholder={tr("豆・産地・香味で検索","Search coffee, origin or flavor")}/></label><select aria-label={tr("豆で絞り込み","Filter by coffee")} value={group} onChange={e=>setGroup(e.target.value)} className={fieldClass+" sm:max-w-xs"}><option value="all">{tr("すべての豆","All coffees")}</option>{groups.map(([k,v])=><option key={k} value={k}>{v.name}</option>)}</select></div>
        {compare.length>0&&<div className="flex flex-wrap items-center justify-between gap-2 bg-[#daa520]/10 rounded-lg p-3 mb-4"><span className="text-sm">{compare.length}/2 {tr("件選択中","selected")}</span><div className="flex gap-2"><button className={btn} onClick={()=>setSelected([])}>{tr("解除","Clear")}</button><button className={primary} disabled={compare.length!==2} onClick={()=>setTab("compare")}>{tr("比較する","Compare")}</button></div></div>}
        {visible.length===0?<div className={panel+" text-center py-12"}><BookOpen className="mx-auto text-[#daa520] mb-4" size={32}/><h3 className="text-lg">{!ready?tr("読込中","Loading"):records.length?tr("条件に合う記録がありません","No matching records"):tr("最初の一杯を記録しましょう","Start your first tasting")}</h3><p className="text-neutral-400 mt-2 text-sm">{tr("記録はこの端末でいつでも見返せます。","Revisit your tasting notes whenever you return on this device.")}</p></div>:<div className="grid md:grid-cols-2 gap-4">{visible.map(r=><article key={r.id} className={panel+" min-w-0"}>
          <div className="flex justify-between gap-2 items-center"><span className="text-neutral-400 text-sm">{r.cupDate}</span><button className={btn+(selected.includes(r.id)?" !border-[#daa520] !text-[#daa520]":"")} aria-pressed={selected.includes(r.id)} onClick={()=>setSelected(s=>s.includes(r.id)?s.filter(x=>x!==r.id):[...s.slice(-1),r.id])}>{tr("比較","Compare")}</button></div>
          <h3 className="mt-3 text-2xl font-light break-words">{r.coffee}</h3><p className="text-neutral-400 text-sm mt-1 break-words">{[r.lot,r.origin,r.process].filter(Boolean).join(" · ")||"—"}</p><p className="mt-4 text-neutral-200 break-words whitespace-pre-wrap">{r.flavor||r.retronasal||tr("香味未記録","No flavor notes")}</p>
          <div className="mt-4 grid grid-cols-3 gap-2 text-sm">{(["roastDate","batch"] as const).map(k=><div key={k}><p className="text-neutral-400">{label(k)}</p><p className="break-words mt-1">{display(r,k)}</p></div>)}<div><p className="text-neutral-400">CVA</p><p className="text-[#daa520] mt-1">{scoreText(r)}</p></div></div>
          <div className="mt-5 flex flex-wrap gap-2"><button className={btn} onClick={()=>setDetail(detail===r.id?null:r.id)}>{tr("詳細","Details")}</button><button className={btn} disabled={problem} onClick={()=>begin(r)}><Pencil size={15}/>{tr("編集","Edit")}</button><button className={btn} disabled={problem} onClick={()=>begin(r,true)}><Copy size={15}/>{tr("再記録","Repeat")}</button><button className={btn} disabled={problem} onClick={()=>setDeleteId(r.id)} aria-label={tr("削除","Delete")+" "+r.coffee}><Trash2 size={16}/></button></div>
          <MemberSave entry={()=>({id:"c-"+r.id+"-"+r.updatedAt,kind:"cup",title:r.coffee,payload:r})}/>
          {deleteId===r.id&&<div className="mt-4 border border-red-400/40 rounded-lg p-3"><p className="text-sm">{tr("この記録を削除しますか？","Delete this record?")}</p><div className="flex gap-2 mt-2"><button className={btn+" !text-red-300"} onClick={()=>remove(r.id)}>{tr("削除する","Delete record")}</button><button className={btn} onClick={()=>setDeleteId(null)}>{tr("キャンセル","Cancel")}</button></div></div>}
          {details?.id===r.id&&<dl className="mt-5 border-t border-white/10 pt-4 grid gap-3"><div><dt className="text-xs text-neutral-400">CVA Affective Score</dt><dd className="text-[#daa520]">{scoreText(r)}</dd></div>{([...Object.keys(fieldLabels)] as (TextKey|RatingKey)[]).map(k=><div key={k}><dt className="text-xs text-neutral-400">{compareLabel(k)}</dt><dd className="break-words whitespace-pre-wrap text-sm mt-1">{display(r,k)}</dd></div>)}</dl>}
        </article>)}</div>}
      </>}
      {tab==="compare"&&<section className={panel}><h2 className="text-2xl mb-5">{tr("2件の記録を比較","Compare two tastings")}</h2>{compare.length<2?<><p className="text-neutral-300 mb-4">{tr("記録一覧から比較する2件を選んでください。","Select two records from the journal.")}</p><button className={btn} onClick={()=>setTab("journal")}>{tr("記録一覧へ","Back to journal")}</button></>:<div className="overflow-x-auto"><table className="w-full table-fixed text-sm text-left"><thead><tr><th className="w-1/4 p-2 text-neutral-400">{tr("比較項目","Attribute")}</th>{compare.map(r=><th key={r.id} className="p-2 text-[#daa520] break-words">{r.coffee}<div className="text-neutral-400 font-normal">{r.cupDate}</div></th>)}</tr></thead><tbody><tr className="border-t border-white/10"><th className="p-2">CVA Affective Score</th>{compare.map(r=><td key={r.id} className="p-2 text-[#daa520]">{scoreText(r)}</td>)}</tr>{(Object.keys(fieldLabels) as (TextKey|RatingKey)[]).filter(k=>k!=="coffee").map(k=><tr key={k} className="border-t border-white/10 align-top"><th className="p-2 font-medium break-words">{compareLabel(k)}</th>{compare.map(r=><td key={r.id} className="p-2 whitespace-pre-wrap break-words text-neutral-200">{display(r,k)}</td>)}</tr>)}</tbody></table></div>}</section>}
      {tab==="guide"&&<section className={panel+" space-y-5 text-neutral-300 leading-relaxed"}><h2 className="text-2xl text-white">{tr("使い方と保存について","How to use Cup Journal")}</h2><p>{tr("SCA 103/104を参考に、記述評価（0〜15）と品質評価（1〜9）を別画面にしました。香味分類は簡略版です。全8品質評価と5杯の均一性・欠点確認から規格104の式で算出します。公式認定ツールではありません。物理評価・詳細な外的評価・試料調製は対象外です。","Based on SCA 103/104, descriptive intensity (0–15) and affective quality (1–9) are separate. Descriptor choices are simplified. The SCA 104 equation uses 8 quality ratings and five-cup checks. This independent tool is not SCA certified; physical, full extrinsic assessment and sample preparation are out of scope.")}</p><p><a href="https://sca.coffee/value-assessment" target="_blank" rel="noopener noreferrer" className="underline text-[#daa520]">{tr("SCA公式CVA資料","Official SCA CVA resources")}</a></p><p>{tr("同じ豆を再記録して焙煎日・バッチ・試飲日の違いを比較できます。元のカッピングツールで出力したCSVも取り込めます。元サイトの記録は変更されません。","Repeat a tasting to compare roast dates, batches and cupping dates. Import CSV exported by the previous journal. Its original cloud records are unchanged.")}</p><p>{tr("CSVは共有・復元用です。CSVを表計算ソフトで安全に開けるよう、数式として扱われる可能性のある文字列の先頭にアポストロフィを付けます。","CSV is for sharing and backup. Potential spreadsheet formulas are prefixed with an apostrophe for safer opening.")}</p></section>}
    </div>
  </main>;
}
