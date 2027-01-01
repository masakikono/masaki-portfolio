import {test} from "node:test";
import assert from "node:assert/strict";
import {canonicalOrigin,isCloudflareProduction,isPublicBuild,guidePath,guideLocation,guideAlternates} from "../src/lib/seo.mjs";
test("only exact official origins are indexed, previews excluded",()=>{
  assert.ok(isCloudflareProduction({SITE_URL:canonicalOrigin}));
  for (const SITE_URL of [undefined,canonicalOrigin+".evil.example",canonicalOrigin+"/","https://stork-members-test.masakikono-portfolio.pages.dev"]) {
    assert.equal(isPublicBuild({SITE_URL}),false);
  }
  assert.equal(isCloudflareProduction({SITE_URL:canonicalOrigin,VERCEL:"1"}),false);
  assert.equal(isPublicBuild({VERCEL:"1",VERCEL_ENV:"preview"}),false);
  assert.equal(isPublicBuild({VERCEL:"1",VERCEL_ENV:"production"}),true);
});
test("locale routes match canonical and reciprocal alternates",()=>{
  for(const lang of ["en","ja"]) {
    const path=guidePath("extraction-yield",lang);
    assert.deepEqual(guideLocation(path),{lang,slug:"extraction-yield"});
    assert.equal(guideAlternates("extraction-yield",lang).canonical,path);
    assert.equal(guideAlternates("extraction-yield",lang).languages.ja,guidePath("extraction-yield","ja"));
    assert.equal(guideAlternates("extraction-yield",lang).languages.en,guidePath("extraction-yield","en"));
  }
  for (const path of ["/members","/api/members","/ja/insights/coffee/../members","/insights/coffee/%3Cscript%3E","/insights/coffee/x?foo=1"]) assert.equal(guideLocation(path),null);
});
