export function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export function isUuid(value: string): boolean {
  return UUID_PATTERN.test(value)
}

/** Keyword-rich, stable product URL: /products/ultrasound-machine-pro-<id>. */
export function productPath(product: { id: string; name: string }): string {
  // Legacy or imported ids are not UUIDs; keep those URLs unambiguous.
  if (!isUuid(product.id)) return `/products/${encodeURIComponent(product.id)}`
  const slug = slugify(product.name) || 'product'
  return `/products/${slug}-${product.id}`
}

/** Accepts either an old UUID URL segment or a slug-id segment. */
export function productIdFromSegment(segment: string): string {
  let decoded = segment
  try {
    decoded = decodeURIComponent(segment)
  } catch {
    // Keep the raw value; the API will return a clean 404.
  }
  if (isUuid(decoded)) return decoded
  const candidate = decoded.slice(-36)
  return isUuid(candidate) ? candidate : decoded
}

export function categoryPath(category: string): string {
  return `/products/category/${encodeURIComponent(slugify(category))}`
}
