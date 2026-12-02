import { Hono } from 'hono'
import { cors } from 'hono/cors'
import type { Env } from './types'
import authRoutes from './routes/auth'
import imageRoutes from './routes/images'
import userRoutes from './routes/users'
import productRoutes from './routes/products'
import orderRoutes from './routes/orders'
import adminRoutes from './routes/admin'

const app = new Hono<{ Bindings: Env }>()

const allowedOrigins = new Set([
  'https://wts-storefront.pages.dev',
  'http://localhost:5173',
])

app.use('/api/*', cors({
  origin: (origin) => allowedOrigins.has(origin) ? origin : '',
  allowMethods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Authorization', 'Content-Type'],
  maxAge: 600,
}))

app.get('/api/health', (c) => c.json({ ok: true }))

app.route('/api/auth', authRoutes)
app.route('/api/images', imageRoutes)
app.route('/api/users', userRoutes)
app.route('/api/products', productRoutes)
app.route('/api/orders', orderRoutes)
app.route('/api/admin', adminRoutes)

// SPA fallback
app.all('*', async (c) => {
  return c.env.ASSETS.fetch(c.req.raw)
})

app.onError((err, c) => {
  console.error(err)
  return c.json({ error: 'Internal server error' }, 500)
})

export default app
