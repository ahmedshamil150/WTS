import { Hono } from 'hono'
import { cors } from 'hono/cors'
import type { Env } from './types'
import authRoutes from './routes/auth'
import imageRoutes from './routes/images'
import userRoutes from './routes/users'
import productRoutes from './routes/products'
import orderRoutes from './routes/orders'
import enquiryRoutes from './routes/enquiries'
import repairRoutes from './routes/repairs'
import adminRoutes from './routes/admin'
import seoRoutes from './routes/seo'
import { injectSeo, resolveSeo } from './lib/seo'

const app = new Hono<{ Bindings: Env }>()

// Origins that are always allowed to call the API. Keep in sync with
// ALLOWED_ORIGINS in wrangler.toml when adding custom domains.
const DEFAULT_ALLOWED_ORIGINS = [
  'https://wts-storefront.pages.dev',
  'https://wellnesstechsolutions.pk',
  'https://www.wellnesstechsolutions.pk',
]

function configuredOrigins(env: Env) {
  return (env.ALLOWED_ORIGINS ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)
}

function isAllowedOrigin(origin: string, env: Env, requestUrl: string) {
  if (!origin) return false

  // Same-origin requests (the Worker serves both the storefront and the API
  // on the custom domain) do not need CORS, but browsers may still send an
  // Origin header for non-GET requests.
  try {
    if (new URL(origin).origin === new URL(requestUrl).origin) return true
  } catch {
    return false
  }

  if (DEFAULT_ALLOWED_ORIGINS.includes(origin)) return true
  if (configuredOrigins(env).includes(origin)) return true

  // Cloudflare Pages preview deployments (<hash>.wts-storefront.pages.dev).
  if (/^https:\/\/[a-z0-9-]+\.wts-storefront\.pages\.dev$/i.test(origin)) return true

  // Local development on any port (Vite picks the next free port when 5173
  // is busy, so an exact list is brittle).
  if (/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)) return true

  return false
}

app.use('/api/*', cors({
  origin: (origin, c) => isAllowedOrigin(origin, c.env, c.req.url) ? origin : '',
  allowMethods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Authorization', 'Content-Type'],
  maxAge: 600,
}))

app.use('/api/*', async (c, next) => {
  await next()
  c.res.headers.set('X-Content-Type-Options', 'nosniff')
  c.res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
})

app.get('/api/health', async (c) => {
  try {
    await c.env.DB.prepare('SELECT 1').first()
    return c.json({ ok: true, database: true, time: new Date().toISOString() })
  } catch (error) {
    console.error('Health check failed', error)
    return c.json({ ok: false, database: false }, 503)
  }
})

app.route('/api/auth', authRoutes)
app.route('/api/images', imageRoutes)
app.route('/api/users', userRoutes)
app.route('/api/products', productRoutes)
app.route('/api/orders', orderRoutes)
app.route('/api/enquiries', enquiryRoutes)
app.route('/api/repairs', repairRoutes)
app.route('/api/admin', adminRoutes)

// Search engine files and route-aware HTML metadata.
app.route('/', seoRoutes)

// Unknown API routes must return JSON, never the SPA shell.
app.all('/api/*', (c) => c.json({ error: 'Not found' }, 404))

// SPA fallback for the storefront and admin panel.
app.all('*', async (c) => {
  const assetResponse = await c.env.ASSETS.fetch(c.req.raw)
  const contentType = assetResponse.headers.get('content-type') ?? ''
  if (c.req.method !== 'GET' || !contentType.includes('text/html')) {
    return assetResponse
  }

  try {
    const seo = await resolveSeo(new URL(c.req.url).pathname, c.env)
    return await injectSeo(assetResponse, seo)
  } catch (error) {
    console.error('SEO head injection failed', error)
    return assetResponse
  }
})

app.onError((err, c) => {
  console.error(err)
  return c.json({ error: 'Internal server error' }, 500)
})

export default app
