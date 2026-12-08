import { useMemo } from 'react'
import { guidePages } from '../../../../shared/seoContent'
import { itemListSchema } from '../../../../shared/structuredData'
import { useSeo } from '../seo'

export default function GuidesPage() {
  const jsonLd = useMemo(
    () => [
      itemListSchema(
        'Ultrasound guides for clinics in Pakistan',
        guidePages.map((page) => ({ name: page.h1, path: page.path })),
      ),
    ],
    [],
  )

  useSeo({
    title: 'Ultrasound Guides: Buying, Maintenance & Repair | WTS',
    description:
      'Practical ultrasound guides for clinics in Pakistan covering machine buying, common faults, probe care and preventive maintenance checklists.',
    canonicalPath: '/guides',
    image: '/hero-2.webp',
    jsonLd,
  })

  return (
    <section className="store-page-section">
      <div className="store-container">
        <div className="store-page-heading">
          <div>
            <p className="store-eyebrow">ULTRASOUND GUIDES</p>
            <h1>Practical guidance for your equipment.</h1>
            <p>Straightforward guides on buying, maintaining and repairing ultrasound equipment in Pakistan.</p>
          </div>
        </div>
        <div className="store-guide-grid">
          {guidePages.map((page) => (
            <a className="store-guide-card" href={page.path} key={page.path}>
              <div className="store-guide-image">
                <img src={page.image} alt="" loading="lazy" />
              </div>
              <div className="store-guide-copy">
                <p className="store-eyebrow">{page.eyebrow}</p>
                <h2>{page.h1}</h2>
                <p>{page.description}</p>
                <span className="store-text-link">Read the guide <span aria-hidden="true">→</span></span>
              </div>
            </a>
          ))}
        </div>
        <div className="store-guide-service-links">
          <h2>Looking for repair support?</h2>
          <p>These service pages explain how we handle machine faults, probe faults, maintenance and pricing questions.</p>
          <div className="store-guide-service-grid">
            <a href="/ultrasound-machine-repair-pakistan">Ultrasound machine repair</a>
            <a href="/ultrasound-probe-repair-pakistan">Ultrasound probe repair</a>
            <a href="/ultrasound-machine-maintenance-pakistan">Ultrasound maintenance</a>
            <a href="/ultrasound-machine-price-pakistan">Ultrasound machine price</a>
          </div>
        </div>
      </div>
    </section>
  )
}
