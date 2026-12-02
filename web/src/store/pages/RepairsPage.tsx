import { generalEnquiryUrl } from '../storeData'

const serviceAreas = [
  {
    number: '01',
    title: 'Ultrasound system repair',
    description: 'Tell us about the system, the issue you are seeing and where the equipment is located.',
  },
  {
    number: '02',
    title: 'Probe & transducer support',
    description: 'Get in touch about probe faults, image quality concerns or compatibility questions.',
  },
  {
    number: '03',
    title: 'Parts & maintenance',
    description: 'Ask about suitable spare parts and ongoing care for your diagnostic equipment.',
  },
]

export default function RepairsPage() {
  return (
    <>
      <section className="store-service-hero">
        <div className="store-container store-service-hero-inner">
          <div>
            <p className="store-eyebrow">WTS TECHNICAL SUPPORT</p>
            <h1>Repair support<br /><em>you can reach.</em></h1>
            <p>When medical imaging equipment needs attention, our team is here to discuss the issue and help you plan the next step.</p>
            <a className="store-button store-button-dark" href={generalEnquiryUrl('Hello, I would like to enquire about repair services for my equipment.')}>Request repair support <span aria-hidden="true">↗</span></a>
          </div>
          <div className="store-service-image"><img src="/hero-3.webp" alt="Diagnostic imaging equipment receiving technical attention" /></div>
        </div>
      </section>
      <section className="store-section store-repair-content">
        <div className="store-container">
          <div className="store-section-heading">
            <div><p className="store-eyebrow">HOW WE CAN HELP</p><h2>Tell us what your equipment needs.</h2></div>
            <p>Share the make and model, a description of the fault and your location. We will discuss the available support with you.</p>
          </div>
          <div className="store-service-grid">
            {serviceAreas.map((service) => (
              <article className="store-service-card" key={service.number}>
                <span>{service.number}</span><h3>{service.title}</h3><p>{service.description}</p>
              </article>
            ))}
          </div>
          <div className="store-repair-note">
            <strong>Need help with an urgent equipment issue?</strong>
            <p>Contact us directly by phone or WhatsApp and include your equipment model and a short description of the problem.</p>
            <a href="/contact">View contact details <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>
    </>
  )
}
