import {test} from "node:test";
import assert from "node:assert/strict";
import {googleVerification} from "../src/lib/search-verification.ts";
const token = "synthetic_test_token_not_a_real_credential";
const production = {SITE_URL:"https://masakikono-portfolio.pages.dev",STORK_GOOGLE_VERIFICATION:token};
test("only explicit production host with validated token emits metadata",()=>{
  assert.equal(googleVerification(production),token);
  for (const patch of [{VERCEL:"1"},{SITE_URL:undefined},{SITE_URL:"https://stork-members-test.masakikono-portfolio.pages.dev"},{SITE_URL:"https://masaki-portfolio.vercel.app"},{STORK_GOOGLE_VERIFICATION:undefined}]) {
    assert.equal(googleVerification({...production,...patch}),undefined);
  }
});
test("ownership value cannot inject markup or unexpected URLs",()=>{
  for (const value of ["short",'<meta name="x" content="bad">',"https://example.com/token","a".repeat(201),token+"\n",token+" "]) {
    assert.equal(googleVerification({...production,STORK_GOOGLE_VERIFICATION:value}),undefined);
  }
});
