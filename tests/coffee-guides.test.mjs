import { test } from "node:test";
import assert from "node:assert/strict";
import { coffeeGuides, guideUrl } from "../src/lib/coffee-guides.ts";

test("guide routes are unique, fixed and internal", () => {
  assert.equal(coffeeGuides.length, 8);
  assert.equal(new Set(coffeeGuides.map(g => g.slug)).size, coffeeGuides.length);
  for (const guide of coffeeGuides) {
    assert.match(guide.slug, /^[a-z0-9-]+$/);
    assert.equal(guideUrl(guide.slug), "/insights/coffee/" + guide.slug);
    assert.equal(guideUrl(guide.slug,"ja"), "/ja/insights/coffee/" + guide.slug);
    for (const source of guide.sources ?? []) {
      const u = new URL(source.url);
      assert.equal(u.protocol, "https:");
      assert.ok(["pmc.ncbi.nlm.nih.gov","www.lecole.jp","sca.coffee","doi.org","shop.hariocorp.co.jp","aeropress.com","help.aeropress.com","beandycoffee.com"].includes(u.hostname));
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

test("the two new guides link to their primary tools and trusted source URLs", () => {
  const brew = coffeeGuides.find(g => g.slug === "coffee-taste-adjustment");
  const cup = coffeeGuides.find(g => g.slug === "coffee-cupping-cva");
  assert.equal(brew.tools[0].href, "/brew-advisor");
  assert.equal(cup.tools[0].href, "/cup-journal");
  assert.ok(brew.sources.some(s => s.url === "https://doi.org/10.1038/s41598-020-73341-4"));
  assert.ok(cup.sources.some(s => s.url === "https://sca.coffee/research/coffee-standards/"));
});

test("all eight guides meet the editorial minimum in Japanese and cover the topic in English", () => {
  for (const guide of coffeeGuides) {
    const slug = guide.slug;
    assert.ok(guide.sources?.length, `${slug}: missing reference`);
    assert.ok(guide.ja.sections.length >= 8 && guide.en.sections.length >= 8);
    const body = guide.ja.sections.map(s => s.body).join("").replace(/\s/g, "");
    assert.ok([...body].length >= 2500, `${slug}: Japanese body is too short`);
    assert.ok(guide.en.sections.map(s => s.body).join(" ").trim().split(/\s+/).length >= 700);
  }
});
