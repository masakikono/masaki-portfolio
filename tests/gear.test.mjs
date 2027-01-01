import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gearIds,productionOrigin,rakutenUrl,gearBuildMode,showRakuten} from '../src/lib/gear/rakuten.mjs';
const links=JSON.parse(readFileSync(new URL('../config/rakuten-links.json',import.meta.url)));
test('exact four supplied text links, correct merchant and product',()=>{
 assert.deepEqual(Object.keys(links).sort(),[...gearIds].sort());
 for(const id of gearIds) assert.equal(rakutenUrl(id,links[id]),links[id]);
 assert.equal(rakutenUrl('neo',links.switch),null);
 const good=links.neo;
 for(const bad of [good.replace('https:','http:'),good.replace('hb.afl.rakuten.co.jp','hb.afl.rakuten.co.jp.evil.test'),good.replace('hb.afl.rakuten.co.jp','hb.afl.rakuten.co.jp@evil.test'),good.replace('hb.afl.rakuten.co.jp','hb.afl.rakuten.co.jp:443'),good.replace('link_type=text','link_type=picttext'),good+'&email=abc',good+'&pc=x',good+'#abc',good+' ', 'javascript:alert(1)'])assert.equal(rakutenUrl('neo',bad),null);
});
test('builds permit commerce only on Cloudflare prod, demo locally',()=>{
 const base={site:productionOrigin,member:'live',requested:'live'};
 assert.equal(gearBuildMode(base),'live');
 for(const patch of [{vercel:'1'},{site:'https://masaki-portfolio.vercel.app'},{site:'https://test.example'},{member:'demo'},{requested:'disabled'}])assert.equal(gearBuildMode({...base,...patch}),'disabled');
 assert.equal(gearBuildMode({member:'demo',requested:'preview'}),'preview');
 assert.equal(gearBuildMode({member:'demo',requested:'preview',vercel:'1'}),'disabled');
});
test('only verified guest on production sees validated ad',()=>{
 const base={mode:'live',demo:false,membersEnabled:true,origin:productionOrigin,signedIn:false,id:'neo',url:links.neo};
 assert.equal(showRakuten(base),true);
 for(const patch of [{signedIn:true},{signedIn:null},{url:''},{url:links.switch},{url:'https://evil.test/'},{origin:'https://masaki-portfolio.vercel.app'},{origin:'https://stork-members-test.masakikono-portfolio.pages.dev'},{membersEnabled:false},{demo:true},{mode:undefined}]) assert.equal(showRakuten({...base,...patch}),false);
});
test('local demo only, no live account or URL required',()=>{
 const d={mode:'preview',demo:true,membersEnabled:true,origin:'http://localhost:3000',signedIn:false,id:'neo',url:undefined};
 assert.equal(showRakuten(d),true);
 assert.equal(showRakuten({...d,signedIn:true}),false);
 assert.equal(showRakuten({...d,origin:'https://masaki-portfolio.vercel.app'}),false);
});
