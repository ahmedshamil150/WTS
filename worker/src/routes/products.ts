import { Hono } from 'hono'
import { requireAuth, requireAdmin } from '../lib/auth'
import { readJsonRecord } from '../lib/request'
import type { AppEnv } from '../lib/auth'
import type { ProductRow } from '../types'

const MAX_PRODUCT_IMAGES = 10
const PRODUCT_COLUMNS = 'id,name,description,price,price_on_request,specs,image_url,category,stock,active,created_at'

interface ProductInput {
  name?: string
  description?: string
  price?: number
  price_on_request?: number
  specs?: string
  image_url?: string
  images?: string[]
  category?: string
  stock?: number
  active?: number
}

function validImageUrl(value: string): boolean {
  return value.length <= 2048 && (value.startsWith('/') || /^https:\/\//i.test(value))
}

function parseImages(value: unknown): { images?: string[]; error?: string } {
  if (!Array.isArray(value)) return { error: 'Images must be a list' }
  if (value.length > MAX_PRODUCT_IMAGES) return { error: `Add no more than ${MAX_PRODUCT_IMAGES} images` }
  const images: string[] = []
  for (const entry of value) {
    if (typeof entry !== 'string') return { error: 'Each image must be a URL' }
    const image = entry.trim()
    if (!image) continue
    if (!validImageUrl(image)) return { error: 'Image URLs must be relative paths or HTTPS URLs' }
    if (!images.includes(image)) images.push(image)
  }
  return { images }
}

function parseProductInput(body: Record<string, unknown>, partial: boolean): { value: ProductInput; error?: string } {
  const value: ProductInput = {}
  const has = (key: string) => Object.prototype.hasOwnProperty.call(body, key)

  if (!partial || has('name')) {
    if (typeof body.name !== 'string' || body.name.trim().length < 2 || body.name.trim().length > 160) {
      return { value, error: 'Name must be between 2 and 160 characters' }
    }
    value.name = body.name.trim()
  }
  if (!partial || has('description')) {
    if (body.description !== undefined && typeof body.description !== 'string') return { value, error: 'Description must be text' }
    const description = typeof body.description === 'string' ? body.description.trim() : ''
    if (description.length > 5000) return { value, error: 'Description is too long' }
    value.description = description
  }
  if (has('price')) {
    if (body.price === null || body.price === '') {
      value.price = 0
      value.price_on_request = 1
    } else if (typeof body.price === 'number' && Number.isFinite(body.price) && body.price >= 0 && body.price <= 1_000_000_000) {
      value.price = body.price
      value.price_on_request = 0
    } else {
      return { value, error: 'Price must be a non-negative number, or empty for price on request' }
    }
  }
  if (has('price_on_request')) {
    if (body.price_on_request !== true && body.price_on_request !== false && body.price_on_request !== 0 && body.price_on_request !== 1) {
      return { value, error: 'Price on request must be true or false' }
    }
    value.price_on_request = body.price_on_request === true || body.price_on_request === 1 ? 1 : 0
  }
  if (!partial && value.price === undefined) {
    value.price = 0
    if (value.price_on_request === undefined) value.price_on_request = 1
  }
  if (!partial && value.price_on_request === 0 && value.price === 0 && !has('price')) {
    return { value, error: 'Enter a price or mark the product as price on request' }
  }
  if (!partial || has('specs')) {
    if (body.specs !== undefined && typeof body.specs !== 'string') return { value, error: 'Specifications must be text' }
    const specs = typeof body.specs === 'string' ? body.specs.trim() : ''
    if (specs.length > 5000) return { value, error: 'Specifications are too long' }
    value.specs = specs
  }
  if (has('images')) {
    const parsedImages = parseImages(body.images)
    if (parsedImages.error) return { value, error: parsedImages.error }
    value.images = parsedImages.images ?? []
  }
  if (has('image_url')) {
    if (body.image_url !== undefined && typeof body.image_url !== 'string') return { value, error: 'Image URL must be text' }
    const imageUrl = typeof body.image_url === 'string' ? body.image_url.trim() : ''
    if (imageUrl && !validImageUrl(imageUrl)) {
      return { value, error: 'Image URL must be a relative path or HTTPS URL' }
    }
    value.image_url = imageUrl
  }
  if (!partial && value.images === undefined && value.image_url !== undefined) {
    value.images = value.image_url ? [value.image_url] : []
  }
  if (!partial && value.images === undefined) value.images = []
  if (!partial || has('category')) {
    if (body.category !== undefined && typeof body.category !== 'string') return { value, error: 'Category must be text' }
    const category = typeof body.category === 'string' ? body.category.trim() : ''
    if (category.length > 100) return { value, error: 'Category is too long' }
    value.category = category
  }
  if (!partial || has('stock')) {
    if (typeof body.stock !== 'number' || !Number.isInteger(body.stock) || body.stock < 0 || body.stock > 1_000_000) {
      return { value, error: 'Stock must be a non-negative whole number' }
    }
    value.stock = body.stock
  }
  if (has('active')) {
    if (body.active !== 0 && body.active !== 1) return { value, error: 'Active must be 0 or 1' }
    value.active = body.active
  }

  if (partial && Object.keys(value).length === 0) return { value, error: 'Provide at least one field to update' }
  return { value }
}

function serializeProduct(row: ProductRow, gallery: string[]) {
  const images = gallery.length ? gallery : row.image_url ? [row.image_url] : []
  return {
    ...row,
    price: row.price_on_request ? null : row.price,
    price_on_request: Boolean(row.price_on_request),
    specs: row.specs ?? '',
    image_url: images[0] ?? '',
    images,
  }
}

async function galleryMap(db: D1Database): Promise<Map<string, string[]>> {
  const rows = await db.prepare(
    'SELECT product_id,image_url FROM product_images ORDER BY sort_order ASC, created_at ASC',
  ).all<{ product_id: string; image_url: string }>()
  const map = new Map<string, string[]>()
  for (const row of rows.results ?? []) {
    const images = map.get(row.product_id) ?? []
    images.push(row.image_url)
    map.set(row.product_id, images)
  }
  return map
}

async function galleryFor(db: D1Database, productId: string): Promise<string[]> {
  const rows = await db.prepare(
    'SELECT image_url FROM product_images WHERE product_id=? ORDER BY sort_order ASC, created_at ASC',
  ).bind(productId).all<{ image_url: string }>()
  return (rows.results ?? []).map((row) => row.image_url)
}

const products = new Hono<AppEnv>()

products.get('/', async (c) => {
  const rows = await c.env.DB.prepare(
    `SELECT ${PRODUCT_COLUMNS} FROM products WHERE active=1 ORDER BY created_at DESC`,
  ).all<ProductRow>()
  const galleries = await galleryMap(c.env.DB)
  return c.json((rows.results ?? []).map((row) => serializeProduct(row, galleries.get(row.id) ?? [])))
})

products.get('/admin', requireAuth, requireAdmin, async (c) => {
  const rows = await c.env.DB.prepare(
    `SELECT ${PRODUCT_COLUMNS} FROM products ORDER BY created_at DESC`,
  ).all<ProductRow>()
  const galleries = await galleryMap(c.env.DB)
  return c.json((rows.results ?? []).map((row) => serializeProduct(row, galleries.get(row.id) ?? [])))
})

products.get('/:id', async (c) => {
  const row = await c.env.DB.prepare(
    `SELECT ${PRODUCT_COLUMNS} FROM products WHERE id=? AND active=1`,
  ).bind(c.req.param('id')).first<ProductRow>()
  if (!row) return c.json({ error: 'Not found' }, 404)
  return c.json(serializeProduct(row, await galleryFor(c.env.DB, row.id)))
})

products.post('/', requireAuth, requireAdmin, async (c) => {
  const body = await readJsonRecord(c)
  if (!body) return c.json({ error: 'Invalid JSON body' }, 400)
  const parsed = parseProductInput(body, false)
  if (parsed.error) return c.json({ error: parsed.error }, 400)

  const id = crypto.randomUUID()
  const p = parsed.value
  const images = p.images ?? []
  const imageUrl = images[0] ?? ''

  const statements = [
    c.env.DB.prepare(
      'INSERT INTO products (id,name,description,price,price_on_request,specs,image_url,category,stock,active) VALUES (?,?,?,?,?,?,?,?,?,?)',
    ).bind(id, p.name, p.description, p.price, p.price_on_request ?? 0, p.specs, imageUrl, p.category, p.stock, p.active ?? 1),
    ...images.map((url, index) =>
      c.env.DB.prepare('INSERT INTO product_images (id,product_id,image_url,sort_order) VALUES (?,?,?,?)')
        .bind(crypto.randomUUID(), id, url, index),
    ),
    c.env.DB.prepare('INSERT INTO audit_log (id,actor_id,action,target) VALUES (?,?,?,?)')
      .bind(crypto.randomUUID(), c.get('user').id, 'create_product', id),
  ]
  await c.env.DB.batch(statements)
  return c.json({ id }, 201)
})

products.patch('/:id', requireAuth, requireAdmin, async (c) => {
  const body = await readJsonRecord(c)
  if (!body) return c.json({ error: 'Invalid JSON body' }, 400)
  const parsed = parseProductInput(body, true)
  if (parsed.error) return c.json({ error: parsed.error }, 400)
  const id = c.req.param('id')
  const exists = await c.env.DB.prepare('SELECT id FROM products WHERE id=?').bind(id).first()
  if (!exists) return c.json({ error: 'Not found' }, 404)

  const p = parsed.value
  const hasImages = Object.prototype.hasOwnProperty.call(p, 'images')
  const hasLegacyImage = Object.prototype.hasOwnProperty.call(p, 'image_url')
  let imageList: string[] | null = null
  if (hasImages) imageList = p.images ?? []
  else if (hasLegacyImage) imageList = p.image_url ? [p.image_url] : []
  if (imageList) p.image_url = imageList[0] ?? ''

  const columns: Array<keyof ProductInput> = ['name', 'description', 'price', 'price_on_request', 'specs', 'image_url', 'category', 'stock', 'active']
  const changes = columns.filter((key) => Object.prototype.hasOwnProperty.call(p, key))
  const statements: D1PreparedStatement[] = []

  if (changes.length) {
    const assignments = changes.map((key) => `${key}=?`).join(',')
    const values = changes.map((key) => p[key])
    statements.push(c.env.DB.prepare(`UPDATE products SET ${assignments} WHERE id=?`).bind(...values, id))
  }
  if (imageList) {
    statements.push(c.env.DB.prepare('DELETE FROM product_images WHERE product_id=?').bind(id))
    statements.push(...imageList.map((url, index) =>
      c.env.DB.prepare('INSERT INTO product_images (id,product_id,image_url,sort_order) VALUES (?,?,?,?)')
        .bind(crypto.randomUUID(), id, url, index),
    ))
  }
  statements.push(
    c.env.DB.prepare('INSERT INTO audit_log (id,actor_id,action,target) VALUES (?,?,?,?)')
      .bind(crypto.randomUUID(), c.get('user').id, 'update_product', id),
  )
  await c.env.DB.batch(statements)
  return c.json({ ok: true })
})

products.delete('/:id', requireAuth, requireAdmin, async (c) => {
  const id = c.req.param('id')
  const exists = await c.env.DB.prepare('SELECT id FROM products WHERE id=?').bind(id).first()
  if (!exists) return c.json({ error: 'Not found' }, 404)
  await c.env.DB.batch([
    c.env.DB.prepare('UPDATE products SET active=0 WHERE id=?').bind(id),
    c.env.DB.prepare('INSERT INTO audit_log (id,actor_id,action,target) VALUES (?,?,?,?)')
      .bind(crypto.randomUUID(), c.get('user').id, 'archive_product', id),
  ])
  return c.json({ ok: true })
})

export default products
