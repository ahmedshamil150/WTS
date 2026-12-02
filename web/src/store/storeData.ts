import { getApiUrl } from '../api'
import type { Product } from '../admin/types'

export const contactDetails = {
  email: 'wellnesstechnicalsolutions@gmail.com',
  phones: [
    { label: '+92 51 5167348', href: 'tel:+92515167348' },
    { label: '+92 323 5599943', href: 'tel:+923235599943' },
  ],
  whatsapp: '923235599943',
  address: 'House No 615-D, Ground Portion, Near Muhammadi Masjid, Lane No. 05, Peshawar Road, Rawalpindi, Pakistan',
}

export const featuredCategories = [
  {
    name: 'Ultrasound machines',
    category: 'Machines',
    image: '/machines.webp',
    description: 'Diagnostic imaging systems for clinics and healthcare providers.',
  },
  {
    name: 'Probes & transducers',
    category: 'Probes',
    image: '/probe.webp',
    description: 'Explore probes and transducers for your ultrasound equipment.',
  },
  {
    name: 'Spare parts',
    category: 'Spare Parts',
    image: '/accessories.webp',
    description: 'Find parts and components to support your equipment.',
  },
  {
    name: 'Accessories',
    category: 'Accessories',
    image: '/hero-2.webp',
    description: 'Practical accessories and supplies for diagnostic imaging.',
  },
] as const

export function slugify(value: string): string {
  return value.trim().toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export function categoryHref(category: string): string {
  return `/products/category/${encodeURIComponent(slugify(category))}`
}

export function categoryName(category: string): string {
  const known = featuredCategories.find((item) => slugify(item.category) === slugify(category))
  return known?.name ?? category
}

export function categoryImage(category: string | null): string {
  if (!category) return '/hero-1.webp'
  const slug = slugify(category)
  const known = featuredCategories.find((item) => slugify(item.category) === slug)
  if (known) return known.image
  if (slug.includes('probe') || slug.includes('transducer')) return '/probe.webp'
  if (slug.includes('part') || slug.includes('accessor')) return '/accessories.webp'
  return '/machines.webp'
}

export function productImageUrl(product: Product): string {
  const image = product.image_url?.replace(
    /\/api\/images\/([^/]+)\/raw(?=$|[?#])/,
    '/api/images/$1/public',
  )
  if (!image) return categoryImage(product.category)
  if (/^https?:\/\//i.test(image)) return image
  return image.startsWith('/api/') ? getApiUrl(image) : image
}

export function formatPrice(value: number): string {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(value)
}

export function productEnquiryUrl(product: Product): string {
  const message = `Hello, I would like to enquire about ${product.name}.`
  return `https://wa.me/${contactDetails.whatsapp}?text=${encodeURIComponent(message)}`
}

export function generalEnquiryUrl(message = 'Hello, I would like to enquire about your products and services.'): string {
  return `https://wa.me/${contactDetails.whatsapp}?text=${encodeURIComponent(message)}`
}
