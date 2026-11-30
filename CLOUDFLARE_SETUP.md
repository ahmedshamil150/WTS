# Cloudflare Setup Guide — WTS Store

## 1. Prerequisites
- Cloudflare account (Account ID from dashboard)
- Node.js + npm
- Wrangler CLI: 
pm i -g wrangler

## 2. Login
wrangler login

## 3. Create Resources
- D1: wrangler d1 create wts-db (save database_id)
- R2 bucket: wrangler r2 bucket create wts-images
- Pages project: connect GitHub repo in Cloudflare dashboard ? Pages ? Create project

## 4. Configure wrangler.toml
`
name = "wts-api"
main = "worker/index.js"
compatibility_date = "2024-01-01"

[[d1_databases]]
binding = "DB"
database_name = "wts-db"
database_id = "<your-db-id>"

[[r2_buckets]]
binding = "IMAGES"
bucket_name = "wts-images"
`

## 5. Secrets (run each, paste value when prompted)
- wrangler secret put JWT_SECRET
- wrangler secret put ADMIN_PASSWORD_HASH

## 6. Database Schema
Run migrations: wrangler d1 execute wts-db --file=schema.sql

## 7. Deploy Worker
wrangler deploy

## 8. Deploy Pages (Frontend)
Cloudflare Pages auto-builds on git push. Build command: 
pm run build, output: dist.

## 9. Custom Domain
Pages ? Custom domains ? add wellnesstechsolutions.pk, update DNS.

## 10. Admin Panel
- Route: /admin
- Auth: JWT (httpOnly cookie), role-based (admin/user)
- Passwords hashed with bcrypt/argon2 via Workers

## Notes
- Free tiers cover small traffic; monitor usage in dashboard.
- Keep API token scoped and never commit secrets.
