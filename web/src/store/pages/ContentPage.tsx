import { useMemo } from 'react'
import type { SeoContentPage } from '../../../../shared/seoContent'
import { contentPagePublished, contentPageUpdated } from '../../../../shared/seoContent'
import {
  articleSchema,
  breadcrumbSchema,
  faqSchema,
  serviceSchema,
} from '../../../../shared/structuredData'
import { generalEnquiryUrl } from '../storeData'
import { useSeo } from '../seo'

export default function ContentPage({ page }: { page: SeoContentPage }) {
  const jsonLd = useMemo(() => {
    const schemas: unknown[] = [
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        page.kind === 'service'
          ? { name: 'Repair services', path: '/repairs' }
          : { name: 'Ultrasound guides', path: '/guides' },
        { name: page.h1, path: page.path },
      ]),
    ]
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
    return schemas
  }, [page])

  useSeo({
    title: page.metaTitle,
    description: page.description,
    canonicalPath: page.path,
    image: page.image,
    type: page.kind === 'guide' ? 'article' : 'website',
    publishedTime: page.kind === 'guide' ? contentPagePublished(page) : undefined,
    modifiedTime: page.kind === 'guide' ? contentPageUpdated(page) : undefined,
    jsonLd,
  })

  return (
    <>
      <section className="store-article-hero">
        <div className="store-container store-article-hero-inner">
          <div>
            <nav className="store-breadcrumbs" aria-label="Breadcrumb">
              <a href="/">Home</a><span>/</span>
              <a href={page.kind === 'service' ? '/repairs' : '/guides'}>
                {page.kind === 'service' ? 'Repair services' : 'Ultrasound guides'}
              </a><span>/</span><span>{page.h1}</span>
            </nav>
            <p className="store-eyebrow">{page.eyebrow}</p>
            <h1>{page.h1}</h1>
            <p className="store-article-intro">{page.intro}</p>
            <div className="store-article-actions">
              <a className="store-button store-button-dark" href="/repairs">Start a repair request <span aria-hidden="true">→</span></a>
              <a className="store-text-link" href={generalEnquiryUrl(`Hello, I would like to ask about ${page.h1}.`)} target="_blank" rel="noreferrer">Ask our team <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          {page.image && (
            <div className="store-article-image">
              <img src={page.image} alt={page.imageAlt ?? page.h1} />
            </div>
          )}
        </div>
      </section>

      <section className="store-section store-article-body">
        <div className="store-container store-article-layout">
          <article className="store-article-content">
            {page.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets && (
                  <ul>
                    {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                )}
              </section>
            ))}

            {page.faqs && page.faqs.length > 0 && (
              <section className="store-article-faq">
                <h2>Frequently asked questions</h2>
                {page.faqs.map((faq) => (
                  <details key={faq.question}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </section>
            )}
          </article>

          <aside className="store-article-aside">
            <div className="store-article-cta">
              <p className="store-eyebrow">NEED HELP?</p>
              <h2>Talk to our team.</h2>
              <p>Share your equipment model and the issue you are seeing. We will explain the next step.</p>
              <a className="store-button store-button-dark" href="/repairs">Request repair support <span aria-hidden="true">→</span></a>
              <a className="store-text-link" href="/contact">Contact details <span aria-hidden="true">↗</span></a>
            </div>

            {page.related && page.related.length > 0 && (
              <nav className="store-article-related" aria-label="Related pages">
                <h2>Related pages</h2>
                {page.related.map((link) => (
                  <a key={link.href} href={link.href}>{link.label} <span aria-hidden="true">→</span></a>
                ))}
              </nav>
            )}
          </aside>
        </div>
      </section>
    </>
  )
}
