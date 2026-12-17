import { useEffect } from 'react'
import { DEFAULT_IMAGE, SITE_NAME, SITE_URL } from '../../../shared/site'
import { localBusinessSchema, websiteSchema } from '../../../shared/structuredData'

export interface SeoOptions {
  title: string
  description: string
  canonicalPath: string
  image?: string
  type?: 'website' | 'article' | 'product'
  robots?: string
  publishedTime?: string
  modifiedTime?: string
  jsonLd?: unknown[]
}

let seoApplied = false

export function hasSeo(): boolean {
  return seoApplied
}

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function upsertLink(rel: string, href: string, extra?: Record<string, string>) {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!element) {
    element = document.createElement('link')
    element.rel = rel
    document.head.appendChild(element)
  }
  element.href = href
  if (extra) {
    for (const [key, value] of Object.entries(extra)) element.setAttribute(key, value)
  }
}

/** Keep the document head in sync after client-side rendering. */
export function setSeo(options: SeoOptions) {
  seoApplied = true
  const canonical = absoluteUrl(options.canonicalPath)
  const image = options.image ? absoluteUrl(options.image) : DEFAULT_IMAGE
  const robots = options.robots ?? 'index, follow, max-image-preview:large'

  document.title = options.title
  upsertMeta('name', 'description', options.description)
  upsertMeta('name', 'robots', robots)
  upsertMeta('property', 'og:type', options.type ?? 'website')
  upsertMeta('property', 'og:site_name', SITE_NAME)
  upsertMeta('property', 'og:locale', 'en_PK')
  upsertMeta('property', 'og:title', options.title)
  upsertMeta('property', 'og:description', options.description)
  upsertMeta('property', 'og:url', canonical)
  upsertMeta('property', 'og:image', image)
  upsertMeta('property', 'og:image:alt', options.title)
  upsertMeta('name', 'twitter:card', 'summary_large_image')
  upsertMeta('name', 'twitter:title', options.title)
  upsertMeta('name', 'twitter:description', options.description)
  upsertMeta('name', 'twitter:image', image)
  upsertLink('canonical', canonical)

  if (options.publishedTime) {
    upsertMeta('property', 'article:published_time', options.publishedTime)
    upsertMeta('property', 'article:modified_time', options.modifiedTime ?? options.publishedTime)
  }

  document.head.querySelectorAll('script[data-wts-seo]').forEach((script) => script.remove())
  const schemas = [localBusinessSchema(), websiteSchema(), ...(options.jsonLd ?? [])]
  const script = document.createElement('script')
  script.type = 'application/ld+json'
  script.setAttribute('data-wts-seo', '')
  script.textContent = JSON.stringify(schemas.length === 1 ? schemas[0] : schemas)
  document.head.appendChild(script)
}

export function useSeo(options: SeoOptions) {
  useEffect(() => {
    setSeo(options)
  })
}
