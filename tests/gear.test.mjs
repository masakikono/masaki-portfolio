import {test} from 'node:test';
import assert from 'node:assert/strict';
import {affiliateUrl,showGear} from '../src/lib/gear/visibility.mjs';
const valid='https://www.amazon.co.jp/dp/B000000001?tag=example-22';
test('requires exact merchant product URL and explicit affiliate tag',()=>{
 assert.equal(affiliateUrl(valid),valid);
 for(const bad of ['http://amazon.co.jp/dp/B000000001?tag=x','https://amazon.co.jp.evil.test/dp/B000000001?tag=x','https://amazon.co.jp@evil.test/dp/B000000001?tag=x','https://amazon.co.jp/dp/B000000001','https://amazon.co.jp/dp/B000000001?tag=x&email=private','https://amazon.co.jp/dp/B000000001?tag=x&tag=y','javascript:alert(1)'])assert.equal(affiliateUrl(bad),null);
});
const base={mode:'live',demo:false,membersEnabled:true,origin:'https://masakikono-portfolio.pages.dev',signedIn:false,url:valid};
test('only verified guest on production sees configured ad',()=>{
 assert.equal(showGear(base),true);
 for(const patch of [{signedIn:true},{signedIn:null},{url:''},{origin:'https://masaki-portfolio.vercel.app'},{origin:'https://stork-members-test.masakikono-portfolio.pages.dev'},{membersEnabled:false},{demo:true},{mode:undefined}]) assert.equal(showGear({...base,...patch}),false);
});
test('local demo only, no live account or URL required',()=>{
 const d={...base,mode:'preview',demo:true,origin:'http://localhost:3000',url:undefined};
 assert.equal(showGear(d),true);
 assert.equal(showGear({...d,signedIn:true}),false);
 assert.equal(showGear({...d,origin:'https://masaki-portfolio.vercel.app'}),false);
});
