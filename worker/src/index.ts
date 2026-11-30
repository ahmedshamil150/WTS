import { Hono } from 'hono'
import type { Env } from './types'
import { requireAuth, requireAdmin } from './lib/auth'
import authRoutes from './routes/auth'
import imageRoutes from './routes/images'
import userRoutes from './routes/users'

const app = new Hono<{ Bindings: Env }>()

app.get('/api/health', (c) => c.json({ ok: true }))

app.route('/api/auth', authRoutes)
app.route('/api/images', imageRoutes)
app.route('/api/users', userRoutes)

// SPA fallback
app.all('*', async (c) => {
  return c.env.ASSETS.fetch(c.req.raw)
})

app.onError((err, c) => {
  console.error(err)
  return c.json({ error: 'Internal server error' }, 500)
})

export default app
