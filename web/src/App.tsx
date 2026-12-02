import { useState } from 'react'

const categories = [
  {
    number: '01',
    name: 'Ultrasound systems',
    description: 'Explore diagnostic imaging systems for a range of clinical needs.',
    image: '/machines.webp',
    alt: 'Ultrasound imaging systems',
  },
  {
    number: '02',
    name: 'Probes & transducers',
    description: 'Find ultrasound probes and transducers for your equipment.',
    image: '/probe.webp',
    alt: 'Ultrasound probes on an imaging system',
  },
  {
    number: '03',
    name: 'Spare parts',
    description: 'Source the parts you need to keep your equipment in service.',
    image: '/accessories.webp',
    alt: 'Electronic components for medical equipment',
  },
  {
    number: '04',
    name: 'Accessories',
    description: 'Browse practical accessories for your diagnostic equipment.',
    image: '/hero-2.webp',
    alt: 'Ultrasound system control panel',
  },
]

const whatsappUrl =
  'https://wa.me/923235599943?text=Hello%2C%20I%27d%20like%20to%20enquire%20about%20your%20equipment.'

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4.5 10h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <div className="announcement">
        <span>Medical imaging equipment & technical solutions</span>
        <a href={whatsappUrl} target="_blank" rel="noreferrer">
          Speak with our team <span aria-hidden="true">↗</span>
        </a>
      </div>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="Wellness Technical Solutions home" onClick={closeMenu}>
          <img src="/logo.png" alt="Wellness Technical Solutions" />
          <span className="brand-name">Wellness Technical<br />Solutions</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
        <nav id="primary-navigation" className={menuOpen ? 'navigation navigation-open' : 'navigation'}>
          <a href="#equipment" onClick={closeMenu}>Equipment</a>
          <a href="#about" onClick={closeMenu}>About us</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="nav-cta" href={whatsappUrl} target="_blank" rel="noreferrer" onClick={closeMenu}>
            Get in touch <ArrowIcon />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero page-width" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> WELLNESS TECHNICAL SOLUTIONS</p>
            <h1>Better equipment.<br /><span>Better care.</span></h1>
            <p className="hero-description">
              Medical imaging equipment and technical solutions for the people who care for us.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#equipment">
                Explore equipment <ArrowIcon />
              </a>
              <a className="text-link" href={whatsappUrl} target="_blank" rel="noreferrer">
                Talk to our team <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="hero-note">
              <span className="note-mark" aria-hidden="true">+</span>
              <span>Supporting healthcare providers across Pakistan</span>
            </div>
          </div>
          <div className="hero-visual">
            <img className="hero-image" src="/hero-1.webp" alt="Ultrasound system in a clinical setting" />
            <div className="image-caption">
              <span className="caption-indicator" />
              <span>Technology for better diagnostics</span>
            </div>
            <div className="hero-stamp" aria-hidden="true">
              <span>WTS</span>
              <span>WELLNESS<br />TECHNICAL<br />SOLUTIONS</span>
            </div>
          </div>
        </section>

        <section className="equipment-section" id="equipment">
          <div className="page-width">
            <div className="section-heading">
              <div>
                <p className="eyebrow">WHAT WE OFFER</p>
                <h2>Equipment for every step<br className="desktop-break" /> of the journey.</h2>
              </div>
              <p className="section-intro">
                From imaging systems to essential parts, find the equipment your practice needs.
              </p>
            </div>
            <div className="category-grid">
              {categories.map((category) => (
                <a className="category-card" href={whatsappUrl} target="_blank" rel="noreferrer" key={category.number}>
                  <div className="category-image-wrap">
                    <img src={category.image} alt={category.alt} loading="lazy" />
                    <span className="category-number">{category.number}</span>
                    <span className="category-arrow"><ArrowIcon /></span>
                  </div>
                  <div className="category-copy">
                    <h3>{category.name}</h3>
                    <p>{category.description}</p>
                  </div>
                </a>
              ))}
            </div>
            <p className="catalog-note">Looking for something specific? <a href={whatsappUrl} target="_blank" rel="noreferrer">Ask us about availability <span aria-hidden="true">↗</span></a></p>
          </div>
        </section>

        <section className="about-section page-width" id="about">
          <div className="about-image">
            <img src="/home-about.webp" alt="Ultrasound equipment ready for clinical use" loading="lazy" />
            <span className="about-image-label">Wellness Technical Solutions <span>•</span> Pakistan</span>
          </div>
          <div className="about-copy">
            <p className="eyebrow">A PARTNER YOU CAN REACH</p>
            <h2>Good technology<br />starts with a<br /><span>good conversation.</span></h2>
            <p>
              Choosing medical equipment is an important decision. Tell us what your clinic needs and our team will help you explore the right options.
            </p>
            <a className="button button-dark" href={whatsappUrl} target="_blank" rel="noreferrer">
              Start a conversation <ArrowIcon />
            </a>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-inner page-width">
            <div>
              <p className="eyebrow">HERE WHEN YOU NEED US</p>
              <h2>Let’s find the right<br />solution for you.</h2>
            </div>
            <div className="contact-actions">
              <a className="button button-light" href={whatsappUrl} target="_blank" rel="noreferrer">
                Message us on WhatsApp <ArrowIcon />
              </a>
              <a href="mailto:wellnesstechnicalsolutions@gmail.com">wellnesstechnicalsolutions@gmail.com</a>
              <a href="tel:+92515167348">+92 51 5167348</a>
              <a href="tel:+923235599943">+92 323 5599943</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main page-width">
          <a className="footer-brand" href="#home">
            <img src="/logo.png" alt="Wellness Technical Solutions" />
            <span className="brand-name">Wellness Technical Solutions</span>
            <span>Medical imaging equipment<br />& technical solutions</span>
          </a>
          <div className="footer-address">
            <span className="footer-label">VISIT US</span>
            <p>House No 615-D, Ground Portion,<br />Near Muhammadi Masjid, Lane No. 05,<br />Peshawar Road, Rawalpindi, Pakistan</p>
          </div>
          <div className="footer-links">
            <span className="footer-label">EXPLORE</span>
            <a href="#equipment">Equipment</a>
            <a href="#about">About us</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
        <div className="footer-bottom page-width">
          <span>© {new Date().getFullYear()} Wellness Technical Solutions</span>
          <a href="https://www.wellnesstechsolutions.pk/">wellnesstechsolutions.pk <span aria-hidden="true">↗</span></a>
        </div>
      </footer>
    </>
  )
}
