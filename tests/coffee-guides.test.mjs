import { test } from "node:test";
import assert from "node:assert/strict";
import { coffeeGuides, guideUrl } from "../src/lib/coffee-guides.ts";

test("guide routes are unique, fixed and internal", () => {
  assert.equal(coffeeGuides.length, 6);
  assert.equal(new Set(coffeeGuides.map(g => g.slug)).size, coffeeGuides.length);
  for (const guide of coffeeGuides) {
    assert.match(guide.slug, /^[a-z0-9-]+$/);
    assert.equal(guideUrl(guide.slug), "/insights/coffee/" + guide.slug);
    assert.equal(guideUrl(guide.slug,"ja"), "/ja/insights/coffee/" + guide.slug);
    for (const source of guide.sources ?? []) {
      const u = new URL(source.url);
      assert.equal(u.protocol, "https:");
      assert.ok(["pmc.ncbi.nlm.nih.gov","www.lecole.jp"].includes(u.hostname));
      assert.equal(u.search, ""); assert.equal(u.username, ""); assert.equal(u.password, "");
    }
    for (const tool of guide.tools) {
      assert.ok(["/bench", "/brew-advisor", "/roast-timer", "/cup-journal"].includes(tool.href));
      assert.ok(tool.ja && tool.en);
    }
  }
});
test("every article has complete bilingual copy and no embedded tracking links", () => {
  for (const guide of coffeeGuides) {
    for (const lang of ["ja", "en"]) {
      const content = guide[lang];
      assert.ok(content.title && content.description && content.exercise);
      assert.ok(content.sections.length >= 3);
      assert.ok(content.sections.every(s => s.title && s.body));
      assert.doesNotMatch(JSON.stringify(content), /https?:|<script|<iframe|javascript:/i);
    }
  }
});
