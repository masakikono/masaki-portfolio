// Run with Node 24: node tests/roast-phases.mjs
import assert from 'node:assert/strict';
import {newRoast,markPhase,roastMetrics,updateRoast,readRoastStore,roastsCsv} from '../src/lib/roast-timer.ts';
const r={...newRoast(),id:"1",start:1000};
const y=markPhase(r,'yellow',241000);
assert.equal(markPhase(y,'crack',241300),y);
const c=markPhase(y,'crack',481000);
const d={...c,end:541000};
const m=roastMetrics(d,d.end);
assert.deepEqual([m.drying,m.maillard,m.development,m.ratio.toFixed(1)],[240000,240000,60000,"11.1"]);
assert.equal(markPhase(d,"yellow",490000,true),d);
assert.equal(markPhase(d,"crack",541001,true),d);
let s=updateRoast({current:r,history:[]},d);
assert.match(roastsCsv(s.history),/"04:00","04:00","04:00"/);
assert.equal(readRoastStore(JSON.stringify(s)).current.yellow,241000);
assert.equal(updateRoast(s,markPhase(d,'yellow',201000,true)).history.length,1);
delete d.yellow;
assert.equal(roastMetrics(readRoastStore(JSON.stringify(s)).current,0).drying,null);
assert.equal(markPhase(r,'crack',401000).crack,401000);
