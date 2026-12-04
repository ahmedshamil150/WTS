import { Hono } from 'hono'
import { requireAuth, requireAdmin } from '../lib/auth'
import type { AppEnv } from '../lib/auth'

const admin = new Hono<AppEnv>()

admin.get('/summary', requireAuth, requireAdmin, async (c) => {
  const [products, activeProducts, orders, pendingOrders, users, images, repairJobs, newRepairJobs, enquiries, recentOrders, recentRepairs] = await Promise.all([
    c.env.DB.prepare('SELECT COUNT(*) AS count FROM products').first<{ count: number }>(),
    c.env.DB.prepare('SELECT COUNT(*) AS count FROM products WHERE active=1').first<{ count: number }>(),
    c.env.DB.prepare('SELECT COUNT(*) AS count FROM orders').first<{ count: number }>(),
    c.env.DB.prepare("SELECT COUNT(*) AS count FROM orders WHERE status='pending'").first<{ count: number }>(),
    c.env.DB.prepare('SELECT COUNT(*) AS count FROM users WHERE active=1').first<{ count: number }>(),
    c.env.DB.prepare('SELECT COUNT(*) AS count FROM images').first<{ count: number }>(),
    c.env.DB.prepare('SELECT COUNT(*) AS count FROM repair_jobs').first<{ count: number }>(),
    c.env.DB.prepare("SELECT COUNT(*) AS count FROM repair_jobs WHERE status='new'").first<{ count: number }>(),
    c.env.DB.prepare('SELECT COUNT(*) AS count FROM product_enquiries').first<{ count: number }>(),
    c.env.DB.prepare(
      `SELECT o.id,o.customer_name,o.total,o.status,o.created_at,
         EXISTS(
           SELECT 1 FROM order_items oi JOIN products p ON p.id=oi.product_id
           WHERE oi.order_id=o.id AND p.price_on_request=1
         ) AS price_on_request
       FROM orders o ORDER BY o.created_at DESC LIMIT 6`,
    ).all(),
    c.env.DB.prepare(
      "SELECT id,customer_name,equipment_type,status,created_at FROM repair_jobs ORDER BY created_at DESC LIMIT 6",
    ).all(),
  ])
  return c.json({
    counts: {
      products: products?.count ?? 0,
      activeProducts: activeProducts?.count ?? 0,
      orders: orders?.count ?? 0,
      pendingOrders: pendingOrders?.count ?? 0,
      users: users?.count ?? 0,
      images: images?.count ?? 0,
      repairJobs: repairJobs?.count ?? 0,
      newRepairJobs: newRepairJobs?.count ?? 0,
      enquiries: enquiries?.count ?? 0,
    },
    recentOrders: recentOrders.results ?? [],
    recentRepairs: recentRepairs.results ?? [],
  })
})

admin.get('/audit', requireAuth, requireAdmin, async (c) => {
  const requestedLimit = Number(c.req.query('limit') ?? 100)
  const limit = Number.isInteger(requestedLimit) ? Math.min(Math.max(requestedLimit, 1), 200) : 100
  const rows = await c.env.DB.prepare(
    'SELECT a.id,a.action,a.target,a.created_at,u.email AS actor_email FROM audit_log a LEFT JOIN users u ON u.id=a.actor_id ORDER BY a.created_at DESC LIMIT ?',
  ).bind(limit).all()
  return c.json(rows.results ?? [])
})

export default admin
