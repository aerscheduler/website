# AerScheduler marketing site

Next.js (App Router) + Tailwind. Design tokens match the React product (`#1967D2`).

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Env

| Variable | Default | Purpose |
|----------|---------|---------|
| `NEXT_PUBLIC_APP_URL` | `https://app.aerscheduler.com` | Signup / sign-in destination |

## Pages

- `/` - landing
- `/product` - product deep-dive + mobile
- `/pricing` - per-aircraft pricing
- `/integrations` - Stripe / Google Calendar / QuickBooks
- `/features` - feature index + per-feature pages
- `/migrating/my-fbo` - MyFBO switching guide
- `/privacy` - privacy policy (canonical; referenced by the apps)
- `/terms-and-conditions` - terms (canonical; referenced by the apps)
- `/terms` - permanent redirect to `/terms-and-conditions`

## Deploy

AWS since 2026-12-08 (Vercel was retired to cut cost). A push to `main` runs
`.github/workflows/deploy.yml`: build the standalone image (`Dockerfile`), push it to
ECR `aerscheduler-website`, swap the `website` container on the API box over SSM
(`infra/box/deploy-website`), then invalidate CloudFront. ~6 minutes. The server's
deploy also calls this workflow when its OpenAPI document changes, so `/docs/api`
follows the API.

Public build-time ids (Google Ads id and labels) are `--build-arg`s in the workflow.
`SITE_REVALIDATE_SECRET` comes from SSM on the box. `proxy.ts` still runs on the
server for the trailing-slash redirect; the `aer_country` cookie is now set by a
CloudFront Function (`infra/prod/functions/website-viewer-response.js`), because
`x-vercel-ip-country` no longer exists.

Caching: CloudFront caches pages for at most an hour (Next's `s-maxage` is capped;
browsers get `max-age=0, must-revalidate`). A deploy clears the whole cache. On-demand
ISR (`/api/revalidate`) refreshes the origin at once, but the edge can serve the old
page for up to an hour after. Query strings ARE part of the cache key, so `?cb=1`
fetches a fresh copy from the origin. `x-cache: Hit/Miss from cloudfront` says which.
