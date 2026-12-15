export const SITE_URL = 'https://wellnesstechsolutions.pk'
export const SITE_NAME = 'Wellness Technical Solutions'
export const SITE_SHORT_NAME = 'WTS'
export const DEFAULT_IMAGE = `${SITE_URL}/og-cover.jpg`
export const DEFAULT_DESCRIPTION =
  'Ultrasound machines, probes, spare parts and repair services for clinics, hospitals and diagnostic centres across Pakistan.'

export const contactDetails = {
  email: 'wellnesstechnicalsolutions@gmail.com',
  phones: [
    { label: '+92 51 5167348', href: 'tel:+92515167348' },
    { label: '+92 323 5599943', href: 'tel:+923235599943' },
  ],
  whatsapp: '923235599943',
  address:
    'House No 615-D, Ground Portion, Near Muhammadi Masjid, Lane No. 05, Peshawar Road, Rawalpindi, Pakistan',
  locality: 'Rawalpindi',
  region: 'Punjab',
  country: 'PK',
}

export const MAP_URL = `https://maps.google.com/?q=${encodeURIComponent(contactDetails.address)}`

/** Google Maps listing used by the "Leave a review" prompt for previous customers. */
export const GOOGLE_REVIEW_URL =
  'https://www.google.com/maps/place//@33.6048759,73.018124,17z/data=!3m1!4b1!4m3!3m2!1s0x38df952f16326b53:0xa930076ebd1716db!12e1'

export const serviceAreas = [
  'Rawalpindi',
  'Islamabad',
  'Lahore',
  'Karachi',
  'Peshawar',
  'Faisalabad',
  'Multan',
  'Gujranwala',
  'Sialkot',
  'Hyderabad',
  'Quetta',
  'Abbottabad',
]

export interface CategorySeo {
  category: string
  name: string
  description: string
  metaDescription: string
  image: string
}

/** Keyword-focused copy for the catalog categories. Keyed by slug. */
export const categorySeo: Record<string, CategorySeo> = {
  machines: {
    category: 'Machines',
    name: 'Ultrasound machines',
    description:
      'Ultrasound machines for clinics, hospitals and diagnostic centres, with guidance on specifications, probes and after-sales support.',
    metaDescription:
      'Browse ultrasound machines available through Wellness Technical Solutions in Pakistan. Compare systems, request pricing and ask about probes, installation and support.',
    image: '/machines.webp',
  },
  probes: {
    category: 'Probes',
    name: 'Ultrasound probes & transducers',
    description:
      'Convex, linear and specialty ultrasound probes and transducers for compatible diagnostic systems.',
    metaDescription:
      'Find ultrasound probes and transducers in Pakistan, including convex and linear probes. Ask WTS about compatibility, availability and probe repair options.',
    image: '/probe.webp',
  },
  'spare-parts': {
    category: 'Spare Parts',
    name: 'Ultrasound spare parts',
    description:
      'Spare parts and components to keep ultrasound equipment working and reduce avoidable downtime.',
    metaDescription:
      'Source ultrasound spare parts in Pakistan through WTS. Share your machine model and the part you need for availability and compatibility guidance.',
    image: '/accessories.webp',
  },
  accessories: {
    category: 'Accessories',
    name: 'Ultrasound accessories',
    description:
      'Practical accessories and consumables for ultrasound scanning, probe care and daily clinical use.',
    metaDescription:
      'Shop ultrasound accessories and consumables in Pakistan, including probe care and scanning supplies. Contact WTS for availability and bulk enquiries.',
    image: '/hero-2.webp',
  },
}
