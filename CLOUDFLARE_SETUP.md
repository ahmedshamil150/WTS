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

Set this on the Worker (not in git):

```bash
npx wrangler secret put JWT_SECRET
```

`MAX_UPLOAD_BYTES`, `ENVIRONMENT`, `ALLOWED_ORIGINS`, `WHATSAPP_NUMBER`, `STORE_URL`,
`FORM_SUBMIT_EMAIL` and `ADMIN_NOTIFICATION_EMAIL` are plain vars in `wrangler.toml`.

[FormSubmit](https://formsubmit.co) delivers every enquiry, repair and order notification
to `FORM_SUBMIT_EMAIL` (currently `shamilsohaib@gmail.com`). No API key or secret is
needed. The first submission triggers an activation email to that inbox — open it and
click the link once to activate delivery.

## 5. Database migrations

```bash
npm run db:migrate:local
npm run db:migrate:remote
```

`migrations/0003_enquiries_repairs.sql` adds optional product pricing, specifications,
multi-image galleries, product enquiry leads and repair jobs. It is additive and keeps
existing product prices and images.

The first administrator is created from `/admin` while the `users` table is empty.
Passwords are hashed with PBKDF2-SHA256 (100k iterations) and sessions use signed JWTs;
there is no `ADMIN_PASSWORD_HASH` secret and no bcrypt dependency.

## 6. Deploy

Push to `main`. Cloudflare's GitHub integration runs two builds automatically:

- **Workers Builds: `wts`** — builds and deploys the Worker, assets and bindings to the
  custom domain
- **Cloudflare Pages: `wts-storefront`** — builds the static mirror and previews

No GitHub Actions secrets are required. For a manual deploy:

```bash
npm run deploy        # build + wrangler deploy (Worker, assets, D1/R2 bindings)
```

## 7. Pages (static mirror)

- Project: `wts-storefront`, production branch `main`
- Build command: `npm run build`
- Output directory: `dist`
- Production env: `VITE_API_BASE_URL=https://wts.<account>.workers.dev`
- Preview env: set the same variable so preview deployments can reach the API

Pushing to GitHub updates Pages and the Worker. The public custom domain is served by
the Worker, so the `Workers Builds: wts` check is the one that updates
`wellnesstechsolutions.pk`.

### Optional GitHub Actions deploy

`.github/workflows/deploy.yml` is an additional type-checked Worker deploy. It runs its
deploy step only when `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` are configured
as repository secrets; otherwise it skips with a warning. Cloudflare's Git integration
remains the primary path.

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
