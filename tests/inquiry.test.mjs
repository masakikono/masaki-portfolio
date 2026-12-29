import test from "node:test";
import assert from "node:assert/strict";
import { emailHref, recipient } from "../src/lib/inquiry.ts";

test("open the native mail handler with only the public recipient", () => {
  assert.equal(recipient, "masaki19931015@gmail.com");
  assert.equal(emailHref, "mailto:" + recipient);
});

// Set SITE_HTML_DIR to the static export or the prerendered Next.js server/app directory.
if (process.env.SITE_HTML_DIR) {
  const { readFileSync } = await import("node:fs");
  const { join } = await import("node:path");
  const routes = process.env.PERSONAL_SITE === "1" ? ["contact"] : ["contact", "products"];
  for (const route of routes) {
    test(`${route} renders a direct email link, with visible address only on Contact`, () => {
      const html = readFileSync(join(process.env.SITE_HTML_DIR, route + ".html"), "utf8");
      const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
      const links = main.match(/<a\b[^>]*href="mailto:[^"]*"[^>]*>/g) ?? [];
      assert.equal(links.length, 1);
      assert.ok(links[0].includes('href="' + emailHref + '"'));
      assert.doesNotMatch(links[0], /\b(target|onclick)=/i);
      assert.equal(main.replace(/<[^>]*>/g, "").includes(recipient), route === "contact");
      assert.doesNotMatch(main, /<form\b|<textarea\b|#inquiry/i);
      assert.equal(main.includes("https://calendar.app.google/"), route === "products");
    });
  }
}
