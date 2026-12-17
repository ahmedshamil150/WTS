import {
  DEFAULT_IMAGE,
  SITE_NAME,
  SITE_URL,
  categorySeo as categoryDefinitions,
  contactDetails,
} from '../../../shared/site'
import {
  articleSchema,
  breadcrumbSchema,
  faqSchema,
  itemListSchema,
  localBusinessSchema,
  productSchema,
  serviceSchema,
  websiteSchema,
  type BreadcrumbItem,
} from '../../../shared/structuredData'
import {
  contentPagePublished,
  contentPageUpdated,
  contentUpdatedDate,
  findContentPage,
  guidePages,
  repairFaqs,
  servicePages,
} from '../../../shared/seoContent'
import { productIdFromSegment, productPath, slugify } from '../../../shared/slugs'
import type { Env } from '../types'

export interface SeoFallback {
  heading: string
  intro?: string
  sections?: Array<{
    heading?: string
    paragraphs?: string[]
    bullets?: string[]
  }>
  faqs?: Array<{ question: string; answer: string }>
  links?: Array<{ label: string; href: string }>
}

export interface SeoMeta {
  title: string
  description: string
  canonicalPath: string
  image?: string
  type?: 'website' | 'article' | 'product'
  robots?: string
  status?: number
  jsonLd?: unknown[]
  publishedTime?: string
  modifiedTime?: string
  fallback?: SeoFallback
}

interface SeoProductRow {
  id: string
  name: string
  description: string | null
  price: number
  price_on_request: number
  specs: string | null
  image_url: string | null
  category: string | null
  stock: number
  created_at: string
}

const PRODUCT_COLUMNS =
  'id,name,description,price,price_on_request,specs,image_url,category,stock,created_at'

const INDEX = 'index, follow, max-image-preview:large, max-snippet:-1'
const NOINDEX = 'noindex, follow'

const SERVICE_LINKS = [
  { name: 'Ultrasound machine repair', path: '/ultrasound-machine-repair-pakistan' },
  { name: 'Ultrasound probe repair', path: '/ultrasound-probe-repair-pakistan' },
  { name: 'Ultrasound maintenance', path: '/ultrasound-machine-maintenance-pakistan' },
  { name: 'Ultrasound machine price guide', path: '/ultrasound-machine-price-pakistan' },
  { name: 'Sell used or broken ultrasound equipment', path: '/sell-used-ultrasound-machine-pakistan' },
]

function normalizePath(pathname: string): string {
  return pathname.replace(/\/+$/, '') || '/'
}

function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

/** Gallery URLs use the public image endpoint so crawlers can fetch them. */
function publicImageUrl(image: string): string {
  const normalized = image.replace(
    /\/api\/images\/([^/]+)\/raw(?=$|[?#])/,
    '/api/images/$1/public',
  )
  return absoluteUrl(normalized)
}

function truncate(value: string, max: number): string {
  const text = value.replace(/\s+/g, ' ').trim()
  if (text.length <= max) return text
  return `${text.slice(0, max - 1).replace(/[\s,.;:-]+$/, '')}…`
}

function descriptionFor(row: SeoProductRow): string {
  const fallback = `${row.name} available through Wellness Technical Solutions in Pakistan. Request pricing, compatibility and availability from our team.`
  return truncate(row.description?.trim() || fallback, 158)
}

async function productGallery(env: Env, productId: string): Promise<string[]> {
  try {
    const rows = await env.DB.prepare(
      'SELECT image_url FROM product_images WHERE product_id=? ORDER BY sort_order ASC, created_at ASC',
    )
      .bind(productId)
      .all<{ image_url: string }>()
    return (rows.results ?? []).map((row) => row.image_url).filter(Boolean)
  } catch {
    return []
  }
}

function parseSpecLines(value: string | null): Array<{ label: string; value: string }> {
  return (value ?? '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const separator = line.indexOf(':')
      return separator > 0
        ? { label: line.slice(0, separator).trim(), value: line.slice(separator + 1).trim() }
        : { label: '', value: line }
    })
    .filter((entry) => entry.value)
}

function productSeo(
  row: SeoProductRow,
  gallery: string[],
): SeoMeta {
  const images = (gallery.length ? gallery : row.image_url ? [row.image_url] : [])
    .filter(Boolean)
    .map(publicImageUrl)
  const imageList = images.length ? images : [DEFAULT_IMAGE]
  const canonicalPath = productPath(row)
  const schemas: unknown[] = [
    productSchema({
      id: row.id,
      name: row.name,
      description: descriptionFor(row),
      url: absoluteUrl(canonicalPath),
      images: imageList,
      category: row.category,
      price: row.price_on_request ? null : row.price,
      priceOnRequest: Boolean(row.price_on_request),
      inStock: row.stock > 0,
      specs: row.specs,
    }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Products', path: '/products' },
      ...(row.category
        ? [{ name: row.category, path: `/products/category/${encodeURIComponent(slugify(row.category))}` }]
        : []),
      { name: row.name, path: canonicalPath },
    ]),
  ]

  return {
    title: `${row.name} | WTS`,
    description: descriptionFor(row),
    canonicalPath,
    image: imageList[0],
    type: 'product',
    robots: INDEX,
    jsonLd: schemas,
    fallback: {
      heading: row.name,
      intro: `${descriptionFor(row)} ${row.price_on_request ? 'Price on request.' : `Price ${row.price.toLocaleString('en-PK')} PKR.`}`,
      sections: [
        {
          heading: 'Specifications',
          bullets: parseSpecLines(row.specs).map((spec) => (spec.label ? `${spec.label}: ${spec.value}` : spec.value)),
        },
      ].filter((section) => section.bullets.length > 0),
      links: [
        { label: 'Browse all ultrasound products', href: '/products' },
        ...(row.category
          ? [{ label: `More ${row.category}`, href: `/products/category/${encodeURIComponent(slugify(row.category))}` }]
          : []),
        { label: 'Repair services', href: '/repairs' },
        { label: 'Contact WTS', href: '/contact' },
      ],
    },
  }
}

async function categorySeo(
  env: Env,
  categorySlug: string,
): Promise<SeoMeta | null> {
  const rows = await env.DB.prepare(
    `SELECT ${PRODUCT_COLUMNS} FROM products WHERE active=1 ORDER BY created_at DESC`,
  ).all<SeoProductRow>()
  const all = rows.results ?? []
  const matches = all.filter((row) => slugify(row.category ?? '') === categorySlug)
  const definition = categoryDefinitions[categorySlug]
  const label = definition?.category ?? matches[0]?.category ?? null
  if (!label) return null

  const canonicalPath = `/products/category/${encodeURIComponent(categorySlug)}`
  const name = definition?.name ?? label
  return {
    title: `${name} in Pakistan | WTS`,
    description: truncate(
      definition?.metaDescription ??
        `Browse ${name.toLowerCase()} available through Wellness Technical Solutions in Pakistan. Compare options, request pricing and ask our team about compatibility and support.`,
      158,
    ),
    canonicalPath,
    image: definition?.image,
    type: 'website',
    robots: INDEX,
    jsonLd: [
      itemListSchema(
        `${name} in Pakistan`,
        matches.map((row) => ({ name: row.name, path: productPath(row) })),
      ),
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
        { name, path: canonicalPath },
      ]),
    ],
    fallback: {
      heading: `${name} in Pakistan`,
      intro: definition?.description,
      links: [
        ...matches.map((row) => ({ label: row.name, href: productPath(row) })),
        { label: 'All products', href: '/products' },
        { label: 'Repair services', href: '/repairs' },
      ],
    },
  }
}

function contentSeo(path: string): SeoMeta | null {
  const page = findContentPage(path)
  if (!page) return null
  const breadcrumbs: BreadcrumbItem[] = [
    { name: 'Home', path: '/' },
    ...(page.kind === 'service'
      ? [{ name: 'Repair services', path: '/repairs' }]
      : [{ name: 'Ultrasound guides', path: '/guides' }]),
    { name: page.h1, path: page.path },
  ]
  const schemas: unknown[] = [breadcrumbSchema(breadcrumbs)]
  if (page.kind === 'service') {
    schemas.push(
      serviceSchema({
        name: page.h1,
        description: page.description,
        path: page.path,
        serviceType: page.eyebrow,
        areaServed: page.areaServed,
      }),
    )
  } else {
    schemas.push(
      articleSchema({
        headline: page.h1,
        description: page.description,
        path: page.path,
        image: page.image,
        datePublished: contentPagePublished(page),
        dateModified: contentPageUpdated(page),
      }),
    )
  }
  if (page.faqs?.length) schemas.push(faqSchema(page.faqs))

  return {
    title: page.metaTitle,
    description: page.description,
    canonicalPath: page.path,
    image: page.image,
    type: page.kind === 'guide' ? 'article' : 'website',
    robots: INDEX,
    jsonLd: schemas,
    publishedTime: page.kind === 'guide' ? contentPagePublished(page) : undefined,
    modifiedTime: page.kind === 'guide' ? contentPageUpdated(page) : undefined,
    fallback: {
      heading: page.h1,
      intro: page.intro,
      sections: page.sections,
      faqs: page.faqs,
      links: [
        ...(page.related ?? []),
        { label: 'Request repair support', href: '/repairs' },
        { label: 'Contact WTS', href: '/contact' },
      ],
    },
  }
}

export async function resolveSeo(pathname: string, env: Env): Promise<SeoMeta> {
  const path = normalizePath(pathname)

  if (path === '/admin' || path.startsWith('/admin/')) {
    return {
      title: 'Admin | Wellness Technical Solutions',
      description: 'Private administration area.',
      canonicalPath: '/admin',
      robots: NOINDEX,
    }
  }

  if (path === '/') {
    return {
      title: 'Ultrasound Machine Repair & Equipment in Pakistan | WTS',
      description:
        'Ultrasound machines, probes, spare parts and repair across Pakistan. We also buy used or broken ultrasound equipment. Call +92 323 5599943.',
      canonicalPath: '/',
      image: DEFAULT_IMAGE,
      type: 'website',
      robots: INDEX,
      jsonLd: [
        localBusinessSchema(),
        websiteSchema(),
        itemListSchema('Ultrasound services in Pakistan', SERVICE_LINKS),
      ],
      fallback: {
        heading: 'Ultrasound equipment and repair in Pakistan',
        intro:
          'Wellness Technical Solutions supplies ultrasound machines, probes, spare parts and accessories, and provides ultrasound repair and maintenance for clinics, hospitals and diagnostic centres across Pakistan. We also buy used, old and non-working ultrasound equipment for refurbishment, parts and resale.',
        links: [
          { label: 'Browse ultrasound products', href: '/products' },
          ...SERVICE_LINKS.map((item) => ({ label: item.name, href: item.path })),
          ...servicePages
            .filter((page) => page.areaServed)
            .map((page) => ({ label: page.h1, href: page.path })),
          { label: 'Contact WTS', href: '/contact' },
        ],
      },
    }
  }

  if (path === '/products') {
    return {
      title: 'Ultrasound Machines, Probes & Spare Parts in Pakistan | WTS',
      description:
        'Browse ultrasound machines, probes, spare parts and accessories available through Wellness Technical Solutions in Pakistan. Request pricing and availability.',
      canonicalPath: '/products',
      image: `${SITE_URL}/machines.webp`,
      type: 'website',
      robots: INDEX,
      jsonLd: [
        itemListSchema('Ultrasound equipment categories', [
          { name: 'Ultrasound machines', path: '/products/category/machines' },
          { name: 'Ultrasound probes & transducers', path: '/products/category/probes' },
          { name: 'Ultrasound spare parts', path: '/products/category/spare-parts' },
          { name: 'Ultrasound accessories', path: '/products/category/accessories' },
        ]),
        breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products' },
        ]),
      ],
      fallback: {
        heading: 'Ultrasound machines, probes and spare parts in Pakistan',
        intro:
          'Browse the WTS catalog of ultrasound machines, probes and transducers, spare parts and accessories. Contact our team for specifications, compatibility and current pricing.',
        links: [
          { label: 'Ultrasound machines', href: '/products/category/machines' },
          { label: 'Ultrasound probes & transducers', href: '/products/category/probes' },
          { label: 'Ultrasound spare parts', href: '/products/category/spare-parts' },
          { label: 'Ultrasound accessories', href: '/products/category/accessories' },
          { label: 'Repair services', href: '/repairs' },
        ],
      },
    }
  }

  if (path === '/repairs') {
    return {
      title: 'Ultrasound Machine Repair Services in Pakistan | WTS',
      description:
        'Ultrasound machine and probe repair support in Pakistan. Share your make, model and fault for diagnosis, parts guidance and a practical repair plan from WTS.',
      canonicalPath: '/repairs',
      image: `${SITE_URL}/hero-3.webp`,
      type: 'website',
      robots: INDEX,
      jsonLd: [
        serviceSchema({
          name: 'Ultrasound machine repair and maintenance in Pakistan',
          description:
            'Ultrasound system repair, probe and transducer support, spare parts and preventive maintenance for clinics, hospitals and diagnostic centres across Pakistan.',
          path: '/repairs',
          serviceType: 'Ultrasound repair and maintenance',
        }),
        faqSchema(repairFaqs),
        breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Repair services', path: '/repairs' },
        ]),
      ],
      fallback: {
        heading: 'Ultrasound machine repair services in Pakistan',
        intro:
          'Share your ultrasound machine or probe model and the fault you are seeing. WTS reviews the symptoms, discusses parts and compatibility, and explains the next practical step.',
        sections: [
          {
            heading: 'Repair support we provide',
            bullets: [
              'Ultrasound system repair and fault diagnosis',
              'Probe and transducer assessment and repair guidance',
              'Spare parts, accessories and compatible replacement options',
              'Preventive maintenance for clinics and diagnostic centres',
            ],
          },
        ],
        faqs: repairFaqs,
        links: [
          ...SERVICE_LINKS.map((item) => ({ label: item.name, href: item.path })),
          ...servicePages
            .filter((page) => page.areaServed)
            .map((page) => ({ label: page.h1, href: page.path })),
          { label: 'Contact WTS', href: '/contact' },
        ],
      },
    }
  }

  if (path === '/about') {
    return {
      title: 'About Wellness Technical Solutions | Ultrasound Supplier Pakistan',
      description:
        'Wellness Technical Solutions is a Rawalpindi ultrasound supplier offering equipment, repair, maintenance and buy-back of used or broken systems in Pakistan.',
      canonicalPath: '/about',
      image: `${SITE_URL}/home-about.webp`,
      type: 'website',
      robots: INDEX,
      jsonLd: [
        localBusinessSchema(),
        breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ]),
      ],
      fallback: {
        heading: 'About Wellness Technical Solutions',
        intro:
          'Wellness Technical Solutions is a Rawalpindi-based supplier of ultrasound machines, probes, spare parts and accessories, with repair, maintenance and buy-back support for healthcare providers across Pakistan.',
        links: [
          { label: 'Browse products', href: '/products' },
          { label: 'Repair services', href: '/repairs' },
          { label: 'Contact WTS', href: '/contact' },
        ],
      },
    }
  }

  if (path === '/contact') {
    return {
      title: 'Contact WTS | Ultrasound Equipment & Repair in Pakistan',
      description:
        'Contact Wellness Technical Solutions in Rawalpindi for ultrasound equipment, probes, spare parts and repair support. Call +92 51 5167348 or +92 323 5599943.',
      canonicalPath: '/contact',
      image: DEFAULT_IMAGE,
      type: 'website',
      robots: INDEX,
      jsonLd: [
        localBusinessSchema(),
        breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]),
      ],
      fallback: {
        heading: 'Contact Wellness Technical Solutions',
        intro:
          'Contact our Rawalpindi team for ultrasound equipment, probes, spare parts and repair support. Call +92 51 5167348 or +92 323 5599943, or message us on WhatsApp.',
        links: [
          { label: 'Browse products', href: '/products' },
          { label: 'Repair services', href: '/repairs' },
          { label: 'Email WTS', href: `mailto:${contactDetails.email}` },
        ],
      },
    }
  }

  if (path === '/guides') {
    return {
      title: 'Ultrasound Guides: Buying, Maintenance & Repair | WTS',
      description:
        'Practical ultrasound guides for clinics in Pakistan covering machine buying, common faults, probe care and preventive maintenance checklists.',
      canonicalPath: '/guides',
      image: `${SITE_URL}/hero-2.webp`,
      type: 'website',
      robots: INDEX,
      jsonLd: [
        itemListSchema(
          'Ultrasound guides for clinics in Pakistan',
          guidePages.map((page) => ({ name: page.h1, path: page.path })),
        ),
        breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Ultrasound guides', path: '/guides' },
        ]),
      ],
      fallback: {
        heading: 'Ultrasound guides for clinics and hospitals in Pakistan',
        intro:
          'Practical guides on buying an ultrasound machine, understanding common faults, caring for probes and keeping your system maintained.',
        links: [
          ...guidePages.map((page) => ({ label: page.h1, href: page.path })),
          { label: 'Repair services', href: '/repairs' },
          { label: 'Browse products', href: '/products' },
        ],
      },
    }
  }

  const content = contentSeo(path)
  if (content) return content

  const categoryMatch = path.match(/^\/products\/category\/([^/]+)$/)
  if (categoryMatch) {
    let categorySlug = categoryMatch[1]
    try {
      categorySlug = decodeURIComponent(categoryMatch[1])
    } catch {
      // Keep the raw segment; it will not match a known category.
    }
    const category = await categorySeo(env, categorySlug)
    if (category) return category
    return {
      title: 'Category not found | Wellness Technical Solutions',
      description: 'The requested product category could not be found.',
      canonicalPath: path,
      robots: NOINDEX,
      status: 404,
    }
  }

  const productMatch = path.match(/^\/products\/([^/]+)$/)
  if (productMatch) {
    const productId = productIdFromSegment(productMatch[1])
    try {
      const row = await env.DB.prepare(
        `SELECT ${PRODUCT_COLUMNS} FROM products WHERE id=? AND active=1`,
      )
        .bind(productId)
        .first<SeoProductRow>()
      if (row) {
        return productSeo(row, await productGallery(env, row.id))
      }
    } catch (error) {
      console.error('Product SEO lookup failed', error)
    }
    return {
      title: 'Product not found | Wellness Technical Solutions',
      description: 'The requested product could not be found. Browse our ultrasound catalog or contact our team for help.',
      canonicalPath: '/products',
      robots: NOINDEX,
      status: 404,
    }
  }

  return {
    title: 'Page not found | Wellness Technical Solutions',
    description: 'The page you requested could not be found. Browse ultrasound equipment and repair services from WTS Pakistan.',
    canonicalPath: path,
    robots: NOINDEX,
    status: 404,
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function escapeXml(value: string): string {
  return escapeHtml(value).replace(/'/g, '&apos;')
}

function headMarkup(seo: SeoMeta): string {
  const canonical = absoluteUrl(seo.canonicalPath)
  const image = seo.image ? absoluteUrl(seo.image) : DEFAULT_IMAGE
  const type = seo.type ?? 'website'
  const robots = seo.robots ?? INDEX
  const jsonLd = seo.jsonLd?.length
    ? JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c')
    : ''

  const tags = [
    `<title>${escapeHtml(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`,
    `<meta name="robots" content="${escapeHtml(robots)}" />`,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    `<link rel="alternate" hreflang="en-PK" href="${escapeHtml(canonical)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(canonical)}" />`,
    `<meta name="geo.region" content="PK-PB" />`,
    `<meta name="geo.placename" content="Rawalpindi" />`,
    `<meta property="og:type" content="${escapeHtml(type)}" />`,
    `<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />`,
    `<meta property="og:locale" content="en_PK" />`,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(seo.title)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(image)}" />`,
  ]
  if (seo.publishedTime) {
    tags.push(`<meta property="article:published_time" content="${escapeHtml(seo.publishedTime)}" />`)
    tags.push(
      `<meta property="article:modified_time" content="${escapeHtml(seo.modifiedTime ?? seo.publishedTime)}" />`,
    )
  }
  if (jsonLd) {
    tags.push(`<script type="application/ld+json" data-wts-seo>${jsonLd}</script>`)
  }
  return tags.join('\n    ')
}

function stripManagedHead(html: string): string {
  return html
    .replace(/<title>[\s\S]*?<\/title>/gi, '')
    .replace(
      /<meta\s+[^>]*(?:name|property)="(?:description|robots|geo\.[^"]+|og:[^"]+|twitter:[^"]+|article:[^"]+)"[^>]*>/gi,
      '',
    )
    .replace(/<link\s+[^>]*rel="(?:canonical|alternate)"[^>]*>/gi, '')
    .replace(/<script[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi, '')
}

function buildFallbackHtml(fallback: SeoFallback): string {
  const parts: string[] = ['<noscript><div class="seo-fallback">']
  parts.push(`<h1>${escapeHtml(fallback.heading)}</h1>`)
  if (fallback.intro) parts.push(`<p>${escapeHtml(fallback.intro)}</p>`)

  for (const section of fallback.sections ?? []) {
    if (section.heading) parts.push(`<h2>${escapeHtml(section.heading)}</h2>`)
    for (const paragraph of section.paragraphs ?? []) {
      parts.push(`<p>${escapeHtml(paragraph)}</p>`)
    }
    if (section.bullets?.length) {
      parts.push(`<ul>${section.bullets.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join('')}</ul>`)
    }
  }

  if (fallback.faqs?.length) {
    parts.push('<h2>Frequently asked questions</h2>')
    for (const faq of fallback.faqs) {
      parts.push(`<h3>${escapeHtml(faq.question)}</h3><p>${escapeHtml(faq.answer)}</p>`)
    }
  }

  if (fallback.links?.length) {
    parts.push(
      '<h2>Related pages</h2><ul>',
      ...fallback.links.map(
        (link) => `<li><a href="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a></li>`,
      ),
      '</ul>',
    )
  }

  parts.push('</div></noscript>')
  return parts.join('\n')
}

/** Replace the document head with route-specific tags before the HTML is sent. */
export async function injectSeo(
  assetResponse: Response,
  seo: SeoMeta,
): Promise<Response> {
  const html = await assetResponse.text()
  const fallback = seo.fallback ? buildFallbackHtml(seo.fallback) : ''
  let injected = stripManagedHead(html).replace(
    /<\/head>/i,
    `  ${headMarkup(seo)}\n  </head>`,
  )
  if (fallback) {
    injected = injected.replace(
      /<div id="root"><\/div>/i,
      `<div id="root"></div>\n${fallback}`,
    )
  }
  const headers = new Headers(assetResponse.headers)
  headers.delete('content-length')
  headers.delete('content-encoding')
  headers.delete('etag')
  headers.set('content-type', 'text/html; charset=utf-8')
  headers.set(
    'cache-control',
    seo.status === 404 ? 'no-store' : 'public, max-age=0, must-revalidate',
  )
  return new Response(injected, {
    status: seo.status ?? assetResponse.status,
    headers,
  })
}

export function robotsTxt(): string {
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin',
    'Disallow: /api/',
    'Disallow: /app.html',
    '',
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ].join('\n')
}

function isoDate(value: string): string {
  if (!value) return ''
  if (value.includes('T')) return value.slice(0, 10)
  return value.slice(0, 10)
}

export async function buildSitemap(env: Env): Promise<string> {
  const staticEntries: Array<{ path: string; lastmod: string }> = [
    { path: '/', lastmod: contentUpdatedDate },
    { path: '/products', lastmod: contentUpdatedDate },
    { path: '/repairs', lastmod: contentUpdatedDate },
    { path: '/guides', lastmod: contentUpdatedDate },
    { path: '/about', lastmod: contentUpdatedDate },
    { path: '/contact', lastmod: contentUpdatedDate },
    ...servicePages.map((page) => ({ path: page.path, lastmod: contentPageUpdated(page) })),
    ...guidePages.map((page) => ({ path: page.path, lastmod: contentPageUpdated(page) })),
  ]

  const categories = new Map<string, string>()
  const products: Array<{ path: string; lastmod: string; images: string[] }> = []
  const galleryByProduct = new Map<string, string[]>()

  try {
    const imageRows = await env.DB.prepare(
      'SELECT product_id, image_url FROM product_images ORDER BY sort_order ASC, created_at ASC',
    ).all<{ product_id: string; image_url: string }>()
    for (const image of imageRows.results ?? []) {
      if (!image.image_url) continue
      const list = galleryByProduct.get(image.product_id) ?? []
      list.push(publicImageUrl(image.image_url))
      galleryByProduct.set(image.product_id, list)
    }
  } catch (error) {
    console.error('Sitemap gallery lookup failed', error)
  }

  try {
    const rows = await env.DB.prepare(
      'SELECT id,name,category,created_at,image_url FROM products WHERE active=1 ORDER BY created_at DESC',
    ).all<{
      id: string
      name: string
      category: string | null
      created_at: string
      image_url: string | null
    }>()
    for (const row of rows.results ?? []) {
      const gallery = galleryByProduct.get(row.id) ?? []
      const images = gallery.length
        ? gallery
        : row.image_url
          ? [publicImageUrl(row.image_url)]
          : []
      products.push({ path: productPath(row), lastmod: isoDate(row.created_at), images })
      if (row.category) {
        const slug = slugify(row.category)
        if (slug) categories.set(slug, row.category)
      }
    }
  } catch (error) {
    console.error('Sitemap product lookup failed', error)
  }

  // Always include the primary catalog categories even when they are empty.
  for (const [slug, label] of [
    ['machines', 'Machines'],
    ['probes', 'Probes'],
    ['spare-parts', 'Spare Parts'],
    ['accessories', 'Accessories'],
  ] as const) {
    if (!categories.has(slug)) categories.set(slug, label)
  }

  const urls: string[] = []
  for (const entry of staticEntries) {
    const path = entry.path
    const priority = path === '/' ? '1.0' : path.startsWith('/guides/') || path.startsWith('/ultrasound-') ? '0.8' : '0.7'
    const lastmod = `<lastmod>${entry.lastmod}</lastmod>`
    urls.push(
      `  <url><loc>${escapeXml(absoluteUrl(path))}</loc>${lastmod}<changefreq>monthly</changefreq><priority>${priority}</priority></url>`,
    )
  }
  for (const slug of categories.keys()) {
    urls.push(
      `  <url><loc>${escapeXml(absoluteUrl(`/products/category/${encodeURIComponent(slug)}`))}</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>`,
    )
  }
  for (const product of products) {
    const lastmod = product.lastmod ? `<lastmod>${product.lastmod}</lastmod>` : ''
    const imageTags = product.images
      .map((image) => `<image:image><image:loc>${escapeXml(image)}</image:loc></image:image>`)
      .join('')
    urls.push(
      `  <url><loc>${escapeXml(absoluteUrl(product.path))}</loc>${lastmod}<changefreq>weekly</changefreq><priority>0.9</priority>${imageTags}</url>`,
    )
  }

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')
}
