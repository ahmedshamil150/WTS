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

## Store administration

The admin panel is available at `/admin`. It uses the existing Worker API, D1 database, and R2 image bucket to manage products, orders, images, team access, account security, and audit history. Sign in with an active administrator account; first-admin setup is offered only when the database has no users.

For production Pages builds, set `VITE_API_BASE_URL` to the URL of the WTS Worker so the admin frontend can reach its API. The Worker CORS allowlist must include the Pages site origin. For local development, run Vite and Wrangler locally; Vite proxies `/api` to `http://localhost:8787`.

Run `npx tsc --noEmit` to type-check the frontend and Worker.

## Cloudflare Pages storefront

The public storefront is deployed from the `ahmedshamil150/WTS` GitHub repository by the dedicated `wts-storefront` Pages project. Its production branch is `main`, with `npm run build` as the build command and `dist` as the output directory.

To upload a local build manually, run `npm run build` followed by `npx wrangler pages deploy dist --project-name wts-storefront --env-file .env`. This deploys only the static storefront; `npm run deploy` continues to deploy the Worker.
