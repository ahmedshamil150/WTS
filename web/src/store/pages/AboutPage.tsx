import { generalEnquiryUrl } from '../storeData'
import { useSeo } from '../seo'

export default function AboutPage() {
  useSeo({
    title: 'About Wellness Technical Solutions | Ultrasound Supplier Pakistan',
    description:
      'Learn about Wellness Technical Solutions, a Rawalpindi-based ultrasound supplier offering equipment, repair, maintenance and buy-back of used or broken systems across Pakistan.',
    canonicalPath: '/about',
    image: '/home-about.webp',
  })

  return (
    <>
      <section className="store-about-hero store-container">
        <div className="store-about-image"><img src="/home-about.webp" alt="Ultrasound equipment ready for clinical use" /></div>
        <div className="store-about-copy">
          <p className="store-eyebrow">ABOUT WELLNESS TECHNICAL SOLUTIONS</p>
          <h1>Technology for better diagnostics.</h1>
          <p>Wellness Technical Solutions supports healthcare providers with medical imaging equipment, product guidance and repair services.</p>
          <p>We help you explore equipment options, find parts and accessories, and connect with technical support when your system needs attention.</p>
          <p>We also buy used, old and non-working ultrasound equipment, assess what can be refurbished, and reuse serviceable parts to keep other systems running.</p>
          <a className="store-button store-button-dark" href="/contact">Talk to our team <span aria-hidden="true">→</span></a>
        </div>
      </section>
      <section className="store-section store-about-values">
        <div className="store-container">
          <p className="store-eyebrow">WHAT WE DO</p>
          <h2>One team for equipment<br />and ongoing support.</h2>
          <div className="store-about-points">
            <article><span>01</span><h3>Equipment</h3><p>Explore ultrasound systems and related equipment for your practice.</p></article>
            <article><span>02</span><h3>Parts & accessories</h3><p>Find probes, transducers, spare parts and essential accessories.</p></article>
            <article><span>03</span><h3>Repair services</h3><p>Get in touch with our team to discuss repair and technical support.</p></article>
            <article><span>04</span><h3>Buy-back & refurbishment</h3><p>We buy used, old or broken ultrasound equipment and refurbish what is practical.</p></article>
          </div>
          <a className="store-text-link" href={generalEnquiryUrl()}>Start a conversation <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </>
  )
}
