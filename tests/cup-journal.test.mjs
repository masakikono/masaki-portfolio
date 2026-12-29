import test from "node:test";
import assert from "node:assert/strict";
import { emptyCup, normalizeCup, exportCsv, parseCsv, mergeCups, parseStore, groupKey, maxRecords } from "../src/lib/cup-journal.ts";
const first={...emptyCup(),coffee:"エチオピア",lot:"A",cupDate:"2026-12-30",fragrance:'floral, "sweet"',flavor:"シトラス\nベリー",acidity:4,preference:5};
test("old CSV schema round-trips Japanese, quoted commas, newlines and unset ratings",()=>assert.deepEqual(parseCsv(exportCsv([first])),[first]));
test("spreadsheet formulas are neutralized",()=>assert.match(exportCsv([{...first,notes:"=HYPERLINK(1)"}]),/"'=HYPERLINK\(1\)"/));
test("rejects invalid ratings, calendar dates, and malformed CSV",()=>{
  assert.throws(()=>normalizeCup({...first,acidity:6}));assert.throws(()=>normalizeCup({...first,cupDate:"2026-02-30"}));assert.throws(()=>parseCsv('coffee,"unterminated'));assert.throws(()=>parseCsv("bad,header\nfoo,bar"));
});
test("import is additive and duplicate-safe",()=>{
  const existing=[{...first,id:"old",createdAt:1,updatedAt:1}]; const second={...first,cupDate:"2026-12-31",flavor:"chocolate"};
  const out=mergeCups(existing,[first,second,second],()=>"new",2);
  assert.equal(out.length,2);assert.equal(out[0].id,"new");assert.deepEqual(out[1],existing[0]);assert.equal(groupKey(out[0]),groupKey(out[1]));
  assert.deepEqual(parseStore(JSON.stringify(out)),out);
});
test("rejects corrupted storage or duplicate IDs without replacing it",()=>{
  assert.throws(()=>parseStore("oops"));const r={...first,id:"one",createdAt:1,updatedAt:1};assert.throws(()=>parseStore(JSON.stringify([r,r])));
});
test("import cannot exceed record cap",()=>{
  const existing=Array.from({length:maxRecords},(_,i)=>({...first,coffee:"Coffee "+i,id:"id"+i,createdAt:i,updatedAt:i}));
  assert.throws(()=>mergeCups(existing,[first],()=>"new",2),/limit/);
});

import { affectiveKeys, intensityKeys, cvaScore, legacyCsvKeys, countCups } from "../src/lib/cup-journal.ts";
test("SCA 104 score, quarter-point rounding, and cup deductions",()=>{
  const r={...emptyCup(),coffee:"CVA",...Object.fromEntries(affectiveKeys.map(k=>[k,7])),nonUniform:0,defective:0};
  assert.equal(cvaScore(r),89.5);
  assert.equal(cvaScore({...r,nonUniform:3,defective:1,defectNotes:"Phenolic"}),81.5);
  assert.equal(cvaScore({...r,nonUniform:0,defective:1,defectNotes:"Phenolic"}),null);
  assert.equal(cvaScore({...r,nonUniform:0,defective:31,defectNotes:"Evenly defective"}),69.5);
  assert.equal(cvaScore({...r,nonUniform:null}),null);
  assert.equal(cvaScore({...r,aOverall:null}),null);
  assert.equal(cvaScore({...r,defective:1,nonUniform:1}),null);
  assert.equal(countCups(31),5);
  for(const [n,expected] of [[1,58],[5,79],[6,84.25],[9,100]]) assert.equal(cvaScore({...r,...Object.fromEntries(affectiveKeys.map(k=>[k,n]))}),expected);
});
test("CVA records preserve zero intensity, quality and cup flags in CSV; reject out-of-range",()=>{
  const r={...first,iAroma:0,iFlavor:15,aFlavor:9,nonUniform:1,defective:1,defectNotes:"Phenolic"};
  assert.deepEqual(parseCsv(exportCsv([r])),[r]);
  assert.throws(()=>normalizeCup({...r,iAroma:16}));
  assert.throws(()=>normalizeCup({...r,aFlavor:0}));
  assert.throws(()=>normalizeCup({...r,defective:32}));
  const legacy=legacyCsvKeys.join(",")+"\n"+legacyCsvKeys.map(k=>'"'+String(first[k]??'').replaceAll('"','""')+'"').join(",");
  const old=parseCsv(legacy)[0];
  assert.equal(old.acidity,4);assert.equal(old.aAcidity,null);assert.equal(old.iAcidity,null);assert.equal(cvaScore(old),null);
});
