import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { normalizeTheme, applyTheme, THEME_INIT } from "../src/lib/theme.mjs";
const css=readFileSync(new URL("../src/app/globals.css",import.meta.url),"utf8");
const palette=block=>Object.fromEntries([...block.matchAll(/--([\w-]+):\s*(#[\da-f]{6});/gi)].map(m=>[m[1],m[2]]));
const light=palette(css.match(/:root \{([^}]+)\}/)[1]);
const dark=palette(css.match(/:root\[data-theme="dark"\] \{([^}]+)\}/)[1]);
const auto=palette(css.match(/:root:not\(\[data-theme="light"\]\) \{([^}]+)\}/)[1]);
function luminance(hex){const c=hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return c[0]*.2126+c[1]*.7152+c[2]*.0722;}
function contrast(a,b){const c=[luminance(a),luminance(b)].sort((a,b)=>b-a);return (c[0]+.05)/(c[1]+.05);}
test("system follows OS and explicit light/dark override it",()=>{assert.match(css,/@media \(prefers-color-scheme: dark\)/);assert.deepEqual(auto,dark);assert.equal(normalizeTheme(null),"system");const attr=new Map();const root={setAttribute:(k,v)=>attr.set(k,v),removeAttribute:k=>attr.delete(k)};applyTheme(root,"light");assert.equal(attr.get("data-theme"),"light");applyTheme(root,"dark");assert.equal(attr.get("data-theme"),"dark");applyTheme(root,"system");assert.equal(attr.has("data-theme"),false);});
test("init only accepts allowlisted storage values and tolerates disabled storage",()=>{for(const v of ["light","dark","system","<script>",null]){let actual=null;vm.runInNewContext(THEME_INIT,{localStorage:{getItem:()=>v},document:{documentElement:{setAttribute:(k,val)=>{assert.equal(k,"data-theme");actual=val;}}}});assert.equal(actual,v==="light"||v==="dark"?v:null);}assert.doesNotThrow(()=>vm.runInNewContext(THEME_INIT,{localStorage:{getItem(){throw Error("blocked");}}}));});
test("main text and buttons meet WCAG AA contrast targets in both palettes",()=>{for(const p of [light,dark]){for(const fg of ["foreground","muted","accent","danger","warning","success"])for(const bg of ["background","page","panel","surface"])assert.ok(contrast(p[fg],p[bg])>=4.5,fg+"/"+bg);for(const bg of ["action","action-hover"])assert.ok(contrast(p["on-action"],p[bg])>=4.5);assert.ok(contrast(p["on-inverse"],p.inverse)>=4.5);for(const bg of ["background","panel","page"])assert.ok(contrast(p.control,p[bg])>=3);}});
