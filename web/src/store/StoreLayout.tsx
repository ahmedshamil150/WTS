import { useEffect, useState, type ReactNode } from 'react'
import { contactDetails, generalEnquiryUrl } from './storeData'
import { hasSeo } from './seo'
import ReviewPopup from './ReviewPopup'

type StoreSection = 'home' | 'products' | 'repairs' | 'about' | 'contact'

const navigation: Array<{ label: string; href: string; section: StoreSection }> = [
  { label: 'Home', href: '/', section: 'home' },
  { label: 'Products', href: '/products', section: 'products' },
  { label: 'Repair services', href: '/repairs', section: 'repairs' },
  { label: 'About', href: '/about', section: 'about' },
  { label: 'Contact', href: '/contact', section: 'contact' },
]

export default function StoreLayout({
  children,
  activeSection,
  pageTitle,
}: {
  children: ReactNode
  activeSection: StoreSection
  pageTitle: string
}) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!hasSeo()) document.title = `${pageTitle} | Wellness Technical Solutions`
  }, [pageTitle])

  return (
    <>
      <a className="store-skip-link" href="#main-content">Skip to content</a>
      <div className="store-announcement">
        <span>Medical imaging equipment, parts & repair support across Pakistan</span>
        <a href={generalEnquiryUrl('Hello, I would like to speak with the WTS team.')}>Talk to our team <span aria-hidden="true">↗</span></a>
      </div>
      <header className="store-header">
        <a className="store-brand" href="/" aria-label="Wellness Technical Solutions home" onClick={() => setMenuOpen(false)}>
          <img src="/logo.png" alt="" />
          <span><strong>Wellness Technical</strong><small>Solutions</small></span>
        </a>
        <button
          className="store-menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="store-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>
        <nav id="store-navigation" className={menuOpen ? 'store-navigation is-open' : 'store-navigation'} aria-label="Main navigation">
          {navigation.map((item) => (
            <a
              href={item.href}
              key={item.section}
              aria-current={activeSection === item.section ? 'page' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a className="store-nav-cta" href={generalEnquiryUrl()}>Get in touch <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main id="main-content">{children}</main>

      <footer className="store-footer">
        <div className="store-footer-main">
          <div className="store-footer-brand">
            <a className="store-brand" href="/">
              <img src="/logo.png" alt="" />
              <span><strong>Wellness Technical</strong><small>Solutions</small></span>
            </a>
            <p>Medical imaging equipment and technical support for healthcare providers.</p>
            <a className="store-footer-contact-link" href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
          </div>
          <div>
            <h2>Explore</h2>
            <a href="/products">All products</a>
            <a href="/repairs">Repair services</a>
            <a href="/guides">Ultrasound guides</a>
            <a href="/about">About WTS</a>
            <a href="/contact">Contact</a>
          </div>
          <div>
            <h2>Repair services</h2>
            <a href="/ultrasound-machine-repair-pakistan">Machine repair</a>
            <a href="/ultrasound-probe-repair-pakistan">Probe repair</a>
            <a href="/ultrasound-machine-maintenance-pakistan">Maintenance</a>
            <a href="/ultrasound-machine-price-pakistan">Price guide</a>
            <a href="/sell-used-ultrasound-machine-pakistan">Sell equipment</a>
          </div>
          <div>
            <h2>Contact</h2>
            {contactDetails.phones.map((phone) => <a key={phone.href} href={phone.href}>{phone.label}</a>)}
            <p>{contactDetails.address}</p>
          </div>
        </div>
        <nav className="store-footer-areas" aria-label="Ultrasound repair by city">
          <span>Repair by city:</span>
          <a href="/ultrasound-repair-rawalpindi">Rawalpindi</a>
          <a href="/ultrasound-repair-islamabad">Islamabad</a>
          <a href="/ultrasound-repair-lahore">Lahore</a>
          <a href="/ultrasound-repair-karachi">Karachi</a>
          <a href="/ultrasound-repair-peshawar">Peshawar</a>
          <a href="/ultrasound-repair-faisalabad">Faisalabad</a>
          <a href="/ultrasound-repair-multan">Multan</a>
          <a href="/ultrasound-repair-gujranwala">Gujranwala</a>
          <a href="/ultrasound-repair-sialkot">Sialkot</a>
          <a href="/ultrasound-repair-hyderabad">Hyderabad</a>
          <a href="/ultrasound-repair-quetta">Quetta</a>
          <a href="/ultrasound-repair-abbottabad">Abbottabad</a>
        </nav>
        <div className="store-footer-bottom">
          <span>© {new Date().getFullYear()} Wellness Technical Solutions</span>
          <a href="https://www.wellnesstechsolutions.pk/" target="_blank" rel="noreferrer">wellnesstechsolutions.pk <span aria-hidden="true">↗</span></a>
        </div>
      </footer>
      <ReviewPopup />
    </>
  )
}
