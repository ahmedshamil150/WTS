# Cloudflare Setup Guide — WTS

This project deploys to **one** Cloudflare account that also hosts other projects.
Only the `wts`, `wts-storefront`, `wts-db` and `wts-images` resources below belong to
this app.

## 1. Prerequisites

- Cloudflare account and API token with Workers, Pages, D1 and R2 permissions
- Node.js + npm
- `npx wrangler` (installed as a dev dependency)

## 2. Login

```bash
npx wrangler login
# or use the token in .env:
# CLOUDFLARE_API_TOKEN=... npx wrangler whoami
```

## 3. Resources

Already created for this project:

| Resource | Name / ID |
|---|---|
| D1 database | `wts-db` / `3bb82d18-14d8-4843-baee-3093de9f0aa9` |
| R2 bucket | `wts-images` |
| Worker | `wts` |
| Pages project | `wts-storefront` (production branch `main`) |
| Custom domain | `wellnesstechsolutions.pk` → Worker `wts` |

Create them from scratch only on a new account:

```bash
npx wrangler d1 create wts-db
npx wrangler r2 bucket create wts-images
npx wrangler pages project create wts-storefront --production-branch main
```

Then update the `database_id` in `wrangler.toml`.

## 4. Secrets

Set these on the Worker (not in git):

```bash
npx wrangler secret put JWT_SECRET
```

`MAX_UPLOAD_BYTES`, `ENVIRONMENT` and `ALLOWED_ORIGINS` are plain vars in
`wrangler.toml`.

## 5. Database migrations

```bash
npm run db:migrate:local
npm run db:migrate:remote
```

The first administrator is created from `/admin` while the `users` table is empty.
Passwords are hashed with PBKDF2-SHA256 (100k iterations) and sessions use signed JWTs;
there is no `ADMIN_PASSWORD_HASH` secret and no bcrypt dependency.

## 6. Deploy

```bash
npm run deploy        # build + wrangler deploy (Worker, assets, D1/R2 bindings)
```

## 7. Pages (static mirror)

- Project: `wts-storefront`, production branch `main`
- Build command: `npm run build`
- Output directory: `dist`
- Production env: `VITE_API_BASE_URL=https://wts.<account>.workers.dev`
- Preview env: set the same variable so preview deployments can reach the API

Pushing to GitHub updates the Pages deployment. The public custom domain is served by
the Worker, so changes reach `wellnesstechsolutions.pk` through
`.github/workflows/deploy.yml` (or a manual `npm run deploy`), not through Pages.

### GitHub Actions secrets

Add `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` under
Settings → Secrets and variables → Actions. The workflow never needs `JWT_SECRET`.

## 8. CORS

Allowed origins are configured in `worker/src/index.ts` and `wrangler.toml`:

- same-origin
- `https://wts-storefront.pages.dev` and its preview subdomains
- localhost on any port
- every origin in `ALLOWED_ORIGINS`

Never use a blanket `*` while `Authorization` headers are in use.

## Notes

- Keep the API token scoped to Workers/Pages/D1/R2 for this account and never commit it.
- Do not modify the `huswall-london*` resources in the same account.
- Free tiers cover small traffic; monitor D1/R2 usage in the dashboard.
