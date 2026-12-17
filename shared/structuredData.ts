import {
  DEFAULT_IMAGE,
  MAP_URL,
  SITE_NAME,
  SITE_URL,
  contactDetails,
  serviceAreas,
} from './site'

export interface BreadcrumbItem {
  name: string
  path: string
}

export interface ProductSchemaInput {
  id: string
  name: string
  description: string
  url: string
  images: string[]
  category?: string | null
  price: number | null
  priceOnRequest: boolean
  inStock: boolean
  specs?: string | null
}

export interface FaqSchemaItem {
  question: string
  answer: string
}

export interface ItemListEntry {
  name: string
  path: string
}

const ORGANIZATION_ID = `${SITE_URL}/#organization`
const WEBSITE_ID = `${SITE_URL}/#website`

export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    '@id': ORGANIZATION_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    image: DEFAULT_IMAGE,
    description:
      'Supplier of ultrasound machines, probes, spare parts and accessories, and provider of ultrasound repair and maintenance support across Pakistan.',
    email: contactDetails.email,
    telephone: contactDetails.phones.map((phone) => phone.label),
    address: {
      '@type': 'PostalAddress',
      streetAddress:
        'House No 615-D, Ground Portion, Near Muhammadi Masjid, Lane No. 05, Peshawar Road',
      addressLocality: contactDetails.locality,
      addressRegion: contactDetails.region,
      addressCountry: contactDetails.country,
    },
    hasMap: MAP_URL,
    areaServed: [
      { '@type': 'Country', name: 'Pakistan' },
      ...serviceAreas.map((name) => ({ '@type': 'City', name })),
    ],
    knowsAbout: [
      'Ultrasound machine repair',
      'Ultrasound probe repair',
      'Ultrasound machine maintenance',
      'Ultrasound spare parts',
      'Ultrasound machines',
      'Medical imaging equipment',
    ],
    priceRange: '$$',
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    publisher: { '@id': ORGANIZATION_ID },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/products?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}

export function productSchema(product: ProductSchemaInput) {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.images,
    sku: product.id,
    url: product.url,
  }
  if (product.category) schema.category = product.category

  const specs = (product.specs ?? '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const separator = line.indexOf(':')
      return separator > 0
        ? { name: line.slice(0, separator).trim(), value: line.slice(separator + 1).trim() }
        : { name: line, value: line }
    })
    .filter((entry) => entry.value)
  if (specs.length) {
    schema.additionalProperty = specs.map((entry) => ({
      '@type': 'PropertyValue',
      name: entry.name,
      value: entry.value,
    }))
  }

  if (!product.priceOnRequest && product.price !== null && Number.isFinite(product.price)) {
    schema.offers = {
      '@type': 'Offer',
      url: product.url,
      priceCurrency: 'PKR',
      price: product.price,
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      seller: { '@id': ORGANIZATION_ID },
    }
  }

  return schema
}

export function serviceSchema(input: {
  name: string
  description: string
  path: string
  serviceType: string
  /** City for a local service page; defaults to countrywide Pakistan. */
  areaServed?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: input.name,
    description: input.description,
    serviceType: input.serviceType,
    url: `${SITE_URL}${input.path}`,
    provider: { '@id': ORGANIZATION_ID },
    areaServed: input.areaServed
      ? { '@type': 'City', name: input.areaServed }
      : { '@type': 'Country', name: 'Pakistan' },
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: `${SITE_URL}/repairs`,
      servicePhone: contactDetails.phones[0].label,
    },
  }
}

export function articleSchema(input: {
  headline: string
  description: string
  path: string
  image?: string
  datePublished: string
  dateModified?: string
}) {
  const image = input.image
    ? /^https?:\/\//i.test(input.image)
      ? input.image
      : `${SITE_URL}${input.image.startsWith('/') ? input.image : `/${input.image}`}`
    : DEFAULT_IMAGE
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.headline,
    description: input.description,
    image,
    author: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` },
    },
    mainEntityOfPage: `${SITE_URL}${input.path}`,
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
  }
}

export function faqSchema(faqs: FaqSchemaItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }
}

export function itemListSchema(name: string, items: ItemListEntry[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: `${SITE_URL}${item.path}`,
    })),
  }
}
