import { contactDetails, generalEnquiryUrl } from '../storeData'
import { useSeo } from '../seo'

export default function ContactPage() {
  const mapUrl = `https://maps.google.com/?q=${encodeURIComponent(contactDetails.address)}`
  useSeo({
    title: 'Contact WTS | Ultrasound Equipment & Repair in Pakistan',
    description:
      'Contact Wellness Technical Solutions in Rawalpindi for ultrasound equipment, probes, spare parts and repair support. Call +92 51 5167348 or +92 323 5599943.',
    canonicalPath: '/contact',
  })

  return (
    <section className="store-page-section store-contact-page">
      <div className="store-container">
        <div className="store-page-heading">
          <div><p className="store-eyebrow">CONTACT WTS</p><h1>Let’s find the right solution.</h1><p>Tell us what you are looking for or what support your equipment needs.</p></div>
        </div>
        <div className="store-contact-grid">
          <article className="store-contact-card store-contact-primary">
            <span className="store-contact-icon" aria-hidden="true">↗</span>
            <p className="store-eyebrow">FASTEST WAY TO REACH US</p>
            <h2>Message our team.</h2>
            <p>Send an enquiry about products, availability or repair services.</p>
            <a className="store-button store-button-light" href={generalEnquiryUrl()}>Chat on WhatsApp <span aria-hidden="true">↗</span></a>
          </article>
          <article className="store-contact-card">
            <span className="store-contact-icon" aria-hidden="true">☎</span>
            <p className="store-eyebrow">CALL US</p>
            <h2>Speak with WTS.</h2>
            <div className="store-contact-links">
              {contactDetails.phones.map((phone) => <a href={phone.href} key={phone.href}>{phone.label}</a>)}
            </div>
          </article>
          <article className="store-contact-card">
            <span className="store-contact-icon" aria-hidden="true">@</span>
            <p className="store-eyebrow">EMAIL</p>
            <h2>Send us a note.</h2>
            <div className="store-contact-links"><a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a></div>
          </article>
          <article className="store-contact-card store-contact-address">
            <span className="store-contact-icon" aria-hidden="true">⌖</span>
            <p className="store-eyebrow">OUR LOCATION</p>
            <h2>Visit us in Rawalpindi.</h2>
            <p>{contactDetails.address}</p>
            <a className="store-text-link" href={mapUrl} target="_blank" rel="noreferrer">Open in Google Maps <span aria-hidden="true">↗</span></a>
          </article>
        </div>
      </div>
    </section>
  )
}
