# WTS App

Storefront and management system for **Wellness Technical Solutions**, a supplier of
ultrasound machines, probes, spare parts, accessories and repair services in Pakistan.

- **Frontend:** React 18 + Vite 6 + TypeScript (single bundle, hand-rolled routing)
- **API:** Cloudflare Workers + Hono 4 (all routes under `/api`)
- **Database:** Cloudflare D1 (`wts-db`) with migrations in `migrations/`
- **Images:** Cloudflare R2 (`wts-images`)
- **Public domain:** https://wellnesstechsolutions.pk

## Current live topology

| Surface | Host | Notes |
|---|---|---|
| Storefront + admin | Worker `wts` on `wellnesstechsolutions.pk` | The Worker serves the API *and* the built SPA from `dist` via the `ASSETS` binding. |
| API | `https://wellnesstechsolutions.pk/api` and `https://wts.<account>.workers.dev/api` | Same Worker. |
| Static mirror | Pages project `wts-storefront` → `https://wts-storefront.pages.dev` | Built from GitHub `main`. Its production build uses `VITE_API_BASE_URL` to call the Worker. |

> **Important:** the custom domain is attached to the **Worker**, not the Pages project.
> A push to GitHub updates `wts-storefront.pages.dev`, but the live domain only changes
> after `npm run deploy` (or a GitHub Action that runs it). Pick one deploy path and keep it.

## SEO

Full SEO implementation notes live in [`SEO.md`](./SEO.md). In short:

- The Worker injects route-specific titles, descriptions, canonicals, Open Graph tags and JSON-LD before sending HTML.
- `/robots.txt` and a D1-backed `/sitemap.xml` are served by the Worker.
- Service pages, 12 city repair pages, a guides hub and ten long-form guides target Pakistan ultrasound repair, probe, maintenance, pricing and buy-back searches.
- Missing route metadata returns real 404s with `noindex`; `/admin` stays `noindex`.
- `npm run build` is still the only frontend build step; no separate prerender step is required.

Google Search Console and Bing Webmaster Tools still need the domain owner to verify the
property and submit `https://wellnesstechsolutions.pk/sitemap.xml`.

## Commands

```bash
npm install
npm run dev                 # Vite on :5173, proxies /api -> localhost:8787
npx wrangler dev            # Worker + local D1/R2 on :8787
npm run build               # build the SPA into dist/
npm run deploy              # build + deploy the Worker and assets
npm run db:migrate:local    # apply migrations to the local D1
npm run db:migrate:remote   # apply migrations to production D1
npx tsc --noEmit            # type-check frontend and Worker
```

## Environment

Copy `.env.example` to `.env` (never commit it) and fill in the Cloudflare values.
`.dev.vars.example` is the local equivalent for `wrangler dev` secrets.

| Key | Where | Purpose |
|---|---|---|
| `CLOUDFLARE_API_TOKEN` | `.env` / CI | Wrangler deploy + Pages upload |
| `CLOUDFLARE_ACCOUNT_ID` | `.env` / CI | Cloudflare account |
| `D1_DATABASE_ID` | `.env` | Reference only; `wrangler.toml` holds the binding |
| `R2_BUCKET` | `.env` | Reference only; `wrangler.toml` holds the binding |
| `JWT_SECRET` | Worker secret | Signs admin session tokens (`wrangler secret put JWT_SECRET`) |
| `VITE_API_BASE_URL` | Pages env (production) | Worker URL used when the SPA is not same-origin |
| `ALLOWED_ORIGINS` | `wrangler.toml` | Extra browser origins allowed to call the API (comma-separated) |
| `MAX_UPLOAD_BYTES` | `wrangler.toml` | Image upload limit (default 10 MB) |
| `WHATSAPP_NUMBER` | `wrangler.toml` | Company WhatsApp number used by the enquiry flow (digits only) |
| `STORE_URL` | `wrangler.toml` | Public URL used in form notification emails |
| `FORM_SUBMIT_EMAIL` | `wrangler.toml` | Inbox that receives every enquiry, repair and order submission |
| `ADMIN_NOTIFICATION_EMAIL` | `wrangler.toml` | Fallback inbox if `FORM_SUBMIT_EMAIL` is not set |

Local Vite loads `VITE_*` values from the project-root `.env` (`envDir` in
`vite.config.ts`). Only `VITE_*` values are exposed to the browser.

## Admin panel

The admin panel lives at `/admin`. It uses the Worker API, D1 and R2 to manage:

- Overview: product/order/repair/enquiry counts and recent activity
- Products: create, edit, activate/deactivate, archive, optional pricing, specifications and multi-image galleries
- Product enquiries: visitors who shared a name and number before the WhatsApp link was revealed
- Repair requests: view, update status, keep internal notes and resend notification emails
- Orders: review order requests, see customer/source details and update status
- Image library: upload, preview, delete (linked images are protected)
- Team access: create admins/staff, change roles, deactivate accounts
- Activity log: audit trail for every mutation
- Security: change your password

The topbar connection badge reflects a real `GET /api/health` check (API + D1), polled
every 60 seconds and when the browser goes online/offline. Expired sessions are cleared
before a request is sent and explain themselves on the sign-in screen.

Sign in with an active administrator account. First-admin setup is offered only while
the `users` table is empty.

## API

| Method | Route | Auth | Purpose |
|---|---|---|---|
| GET | `/api/health` | none | API + D1 health |
| POST | `/api/auth/bootstrap` | none (first user only) | Create the first admin |
| POST | `/api/auth/login` | none | Sign in |
| GET | `/api/auth/me` | bearer | Current user |
| POST | `/api/auth/change-password` | bearer | Change password |
| GET | `/api/products` | none | Active products |
| GET | `/api/products/:id` | none | Product detail |
| POST/PATCH/DELETE | `/api/products…` | admin | Manage catalog (delete = archive) |
| POST | `/api/enquiries` | none | Capture name/phone and return the product WhatsApp link |
| GET | `/api/enquiries` | admin | Product enquiry leads |
| POST | `/api/repairs` | none | Submit a repair request and trigger notifications |
| GET/PATCH | `/api/repairs…` | admin | Review/update repair requests |
| POST | `/api/repairs/:id/notify` | admin | Resend repair notification emails |
| POST | `/api/orders` | none | Submit an order request and return a reference + WhatsApp link (no payment) |
| GET/PATCH | `/api/orders…` | admin | Review/update order requests |
| GET/POST | `/api/images…` | auth/admin | Image library |
| GET | `/api/images/:id/public` | none | Image used by an active product |
| GET/POST/PATCH/DELETE | `/api/users…` | admin | Team accounts |
| GET | `/api/admin/summary`, `/api/admin/audit` | admin | Dashboard + audit |

## Order requests

The storefront stays enquiry-led: there is no cart, checkout or online payment.
After a visitor shares their name and phone on a product page, they can send an
order request for a quantity. The request is saved to D1 and appears under
**Admin → Order requests** with a reference such as `C325D69A`.

Fixed-price products show an indicative total. Price-on-request products keep a
zero line price and display **On request** in the admin panel. The customer is
handed to WhatsApp to confirm price, availability and delivery. A submitted
request is remembered per product in localStorage under
`wts:product-order:<productId>`.

## Form notifications

Every public form submission — product enquiry, repair request and order request — is
saved to D1 and emailed to `FORM_SUBMIT_EMAIL` (currently
`shamilsohaib@gmail.com`) through [FormSubmit](https://formsubmit.co). The customer's
WhatsApp flow is unchanged.

Delivery is best-effort: the database write succeeds first, so a notification failure
never blocks the customer. The request to FormSubmit times out after 15 seconds and the
result is recorded in the repair job's `notification_status`. When a customer supplies an
email, FormSubmit's auto-reply is requested as well.

The first submission to a new address triggers FormSubmit's activation email. Open that
message and click the activation link once; later submissions are delivered normally.
No API key or Worker secret is required. The admin can resend a repair notification from
the repair detail dialog.

## CORS

The Worker allows:

- same-origin requests (the custom domain)
- `https://wts-storefront.pages.dev`
- any `https://<hash>.wts-storefront.pages.dev` preview deployment
- any `http://localhost:<port>` for development
- anything listed in `ALLOWED_ORIGINS`

Add a custom Pages domain to `ALLOWED_ORIGINS` in `wrangler.toml` before pointing it at
the API.

## Deploying

**Worker (current live path):**

```bash
npm run deploy
```

**Automatic deployment (Cloudflare GitHub integration):**

Both Cloudflare projects are connected to this repository and build on every push to
`main`:

- `Workers Builds: wts` — builds and deploys the Worker + static assets to the live domain
- `Cloudflare Pages` — builds `wts-storefront` (production and preview URLs)

No GitHub Actions secrets are required for Cloudflare's builds. The optional
`.github/workflows/deploy.yml` does a second, type-checked Worker deploy only when
`CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repository secrets exist; otherwise it
skips the deploy with a warning. Keep one deploy path if you want to avoid duplicate
builds.

**Pages (static mirror / preview):**

GitHub `main` builds automatically with:

- Build command: `npm run build`
- Output directory: `dist`
- Production env: `VITE_API_BASE_URL=https://wts.<account>.workers.dev`

Or upload manually:

```bash
npm run build
npx wrangler pages deploy dist --project-name wts-storefront --env-file .env
```

`assets/_headers` is copied into `dist` and applies to Pages and Workers assets
(security headers, immutable asset caching). SPA deep links are handled by the Worker's
`not_found_handling = "single-page-application"` setting and by Pages' own SPA fallback —
do **not** add a `/* /index.html 200` redirect rule, Workers rejects it as a loop.
