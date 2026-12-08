# Cloudflare migration — preparation only

Do not deploy, merge into master, change DNS, or purchase services without owner approval. Keep Vercel intact. This branch is public; never commit secrets.

## Baseline inspected
- Next.js 16.2.1, React 19.2.4, TypeScript, Tailwind 4; npm lockfile exists.
- src/app/page.tsx uses dynamic import with SSR enabled.
- next.config.ts permits remote images from Unsplash, Picsum and Pexels.
- rss-parser, Three.js, React Three Fiber and Framer Motion require runtime/regression checks.

## Adapter decision
Cloudflare recommends vinext for new projects, but it is beta. Evaluate OpenNext first to retain the existing Next.js build pipeline; verify exact Next.js version support before selecting. No dependencies changed yet.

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

Status: preliminary source review only; no local build, runtime tests or deployment performed.
