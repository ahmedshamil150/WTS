# WTS App

Vite + React frontend, Cloudflare Workers (Hono) API, D1 database, R2 storage.

## Commands
- npm install
- npm run dev
- npx wrangler dev
- npm run build
- npm run deploy
- npm run db:migrate:local / db:migrate:remote

## API
See brief. All routes prefixed /api.

## Cloudflare Pages storefront

The public storefront is deployed from the `ahmedshamil150/WTS` GitHub repository by the dedicated `wts-storefront` Pages project. Its production branch is `main`, with `npm run build` as the build command and `dist` as the output directory.

To upload a local build manually, run `npm run build` followed by `npx wrangler pages deploy dist --project-name wts-storefront --env-file .env`. This deploys only the static storefront; `npm run deploy` continues to deploy the Worker.
