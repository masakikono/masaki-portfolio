# Cloudflare migration — preparation only

Do not deploy, merge into master, change DNS, or purchase services without owner approval. Keep Vercel intact. This branch is public; never commit secrets.

## Baseline inspected
- Next.js 16.2.1, React 19.2.4, TypeScript, Tailwind 4; npm lockfile exists.
- src/app/page.tsx uses dynamic import with SSR enabled.
- next.config.ts permits remote images from Unsplash, Picsum and Pexels.
- rss-parser, Three.js, React Three Fiber and Framer Motion require runtime/regression checks.

## Adapter decision
Cloudflare recommends vinext for new projects, but it is beta. Evaluate OpenNext first to retain the existing Next.js build pipeline; verify exact Next.js version support before selecting. OpenNext 1.20.20, Next.js 16.4.5 and Wrangler 4.171.1 are now committed with the lockfile.

## Local-only setup
Use a disposable checkout of this branch. Run npm ci, npm run lint, npm run build and record baseline failures. With Wrangler >=4.68, run `npx wrangler setup --dry-run` to inspect proposed OpenNext configuration; after reviewing, run `npx wrangler setup` (not deploy). Review package and lockfile diffs, ignore .wrangler, .open-next and secret files, then run generated preview script locally. Do not run deploy. Verify image handling without enabling paid services. Check all route handlers, RSS network requests, caching, environment variables and Worker bundle/CPU limits. Compare with baseline.

## Acceptance gates
- All existing routes, mobile/desktop, Japanese/English, calculators, timer, journal and persistence, RSS, images and 3D animations work.
- No secrets in source or browser bundles; no paid bindings; verify commercial-use terms and free quotas.
- Preview only after owner authorizes external deployment; use separate Worker, no production DNS changes, prevent indexing.
- Record build/test results, exact dependency versions and rollback steps. Owner approves before production or master merge. Existing Vercel URL stays available; it cannot be transferred to Cloudflare.

## References
- https://developers.cloudflare.com/workers/framework-guides/automatic-configuration/
- https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/
- https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/

## Verified baseline (2026-12-09)
- Locked build and localhost HTTP smoke tests passed: https://github.com/masakikono/masaki-portfolio/actions/runs/48240179846
- Dependency refresh build passed: https://github.com/masakikono/masaki-portfolio/actions/runs/48240179738
- Audit: zero high/critical, four moderate findings in Terser dependency chain. Assess exposure before external deployment.
- Automatic CI uses npm ci; dependency refresh is manual only. No cloud deployment performed.

## Private test preparation — approval gate
- Continue localhost-only tests until owner approves any external deployment.
- Before creating a cloud Worker, confirm Free plan, no paid bindings, no production routes or DNS, and verify access protection is available without charges. Do not assume a preview URL is private.
- Keep workers_dev and preview_urls disabled. Do not enable a public endpoint to test access protection. If a private endpoint cannot be established safely, use local testing instead.
- Never use production credentials or send real contact submissions. Test contact validation with mocks.
- Verify authentication denies anonymous access before sharing any test URL. No indexing; no production traffic.
- Browser regression: desktop/mobile, language switch, calculators, timer, journal if present, RSS, images, animations, console errors and persistence. HTTP success alone does not prove functionality.
- Stop on new high/critical findings, unexpected charges, permission expansion or external exposure; obtain owner approval.
- Rollback: leave Vercel and DNS unchanged; remove only the test Worker if explicitly approved.

References: https://developers.cloudflare.com/cloudflare-one/access/ and https://developers.cloudflare.com/workers/platform/limits/

