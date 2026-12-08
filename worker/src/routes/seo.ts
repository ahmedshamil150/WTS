import { Hono } from 'hono'
import { buildSitemap, robotsTxt } from '../lib/seo'
import type { Env } from '../types'

const seoRoutes = new Hono<{ Bindings: Env }>()

seoRoutes.get('/robots.txt', (c) => {
  return c.body(robotsTxt(), 200, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Cache-Control': 'public, max-age=3600',
  })
})

seoRoutes.get('/sitemap.xml', async (c) => {
  const xml = await buildSitemap(c.env)
  return c.body(xml, 200, {
    'Content-Type': 'application/xml; charset=utf-8',
    'Cache-Control': 'public, max-age=3600',
  })
})

export default seoRoutes
