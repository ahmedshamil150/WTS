import { useState, type FormEvent } from 'react'
import { api } from '../../api'
import { contactDetails, generalEnquiryUrl } from '../storeData'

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

interface RepairForm {
  name: string
  phone: string
  email: string
  equipment_type: string
  brand_model: string
  issue: string
  location: string
  preferred_contact: string
}

interface RepairResponse {
  id: string
  reference: string
  email_configured: boolean
}

const emptyForm: RepairForm = {
  name: '',
  phone: '',
  email: '',
  equipment_type: 'Ultrasound machine',
  brand_model: '',
  issue: '',
  location: '',
  preferred_contact: 'whatsapp',
}

export default function RepairsPage() {
  const [form, setForm] = useState<RepairForm>(emptyForm)
  const [website, setWebsite] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState<{ reference: string; name: string; equipment: string } | null>(null)

  const update = (field: keyof RepairForm, value: string) => setForm((current) => ({ ...current, [field]: value }))

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (website.trim()) return
    setSaving(true)
    setError('')
    try {
      const result = await api<RepairResponse>('/repairs', {
        method: 'POST',
        body: JSON.stringify({ ...form, website }),
      })
      setSubmitted({ reference: result.reference, name: form.name.trim(), equipment: form.equipment_type })
      setForm(emptyForm)
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Your repair request could not be sent. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <section className="store-service-hero">
        <div className="store-container store-service-hero-inner">
          <div>
            <p className="store-eyebrow">WTS TECHNICAL SUPPORT</p>
            <h1>Repair support<br /><em>you can reach.</em></h1>
            <p>When medical imaging equipment needs attention, our team is here to discuss the issue and help you plan the next step.</p>
            <a className="store-button store-button-dark" href="#repair-request">Start a repair request <span aria-hidden="true">↓</span></a>
          </div>
          <div className="store-service-image"><img src="/hero-3.webp" alt="Diagnostic imaging equipment receiving technical attention" /></div>
        </div>
      </section>

      <section className="store-section store-repair-content" id="repair-request">
        <div className="store-container">
          <div className="store-section-heading">
            <div><p className="store-eyebrow">TELL US WHAT YOU NEED</p><h2>Request repair support.</h2></div>
            <p>Share the equipment details and a short description of the fault. We will contact you soon to discuss the next step.</p>
          </div>

          <div className="store-repair-form-layout">
            <div className="store-repair-form-panel">
              {submitted ? (
                <div className="store-repair-success" role="status">
                  <p className="store-eyebrow">REQUEST RECEIVED</p>
                  <h2>We will contact you soon.</h2>
                  <p>Thanks, {submitted.name}. Our team has received your repair request for <strong>{submitted.equipment}</strong> and will be in touch using your preferred contact method.</p>
                  <p className="store-repair-reference">Reference <strong>{submitted.reference}</strong></p>
                  <div className="store-detail-actions">
                    <a className="store-button store-button-dark" href={generalEnquiryUrl(`Hello, I submitted repair request ${submitted.reference} for ${submitted.equipment}.`)} target="_blank" rel="noreferrer">Message us on WhatsApp <span aria-hidden="true">↗</span></a>
                    <button className="store-text-button" type="button" onClick={() => setSubmitted(null)}>Submit another request</button>
                  </div>
                </div>
              ) : (
                <form className="store-repair-form" onSubmit={submit}>
                  <div className="store-form-grid">
                    <label>Your name<input required minLength={2} maxLength={120} autoComplete="name" value={form.name} onChange={(event) => update('name', event.target.value)} placeholder="Full name" /></label>
                    <label>Phone / WhatsApp<input required minLength={7} maxLength={25} inputMode="tel" autoComplete="tel" value={form.phone} onChange={(event) => update('phone', event.target.value)} placeholder="e.g. 0323 5599943" /></label>
                  </div>
                  <div className="store-form-grid">
                    <label>Email <span className="store-optional">(optional)</span><input type="email" maxLength={254} autoComplete="email" value={form.email} onChange={(event) => update('email', event.target.value)} placeholder="you@example.com" /></label>
                    <label>Equipment type
                      <select value={form.equipment_type} onChange={(event) => update('equipment_type', event.target.value)}>
                        <option>Ultrasound machine</option>
                        <option>Probe / transducer</option>
                        <option>Spare part</option>
                        <option>Accessory</option>
                        <option>Other equipment</option>
                      </select>
                    </label>
                  </div>
                  <div className="store-form-grid">
                    <label>Make / model<input maxLength={160} value={form.brand_model} onChange={(event) => update('brand_model', event.target.value)} placeholder="e.g. Mindray DC-40" /></label>
                    <label>Location<input maxLength={300} value={form.location} onChange={(event) => update('location', event.target.value)} placeholder="City / clinic" /></label>
                  </div>
                  <label>What is the issue?<textarea required minLength={5} maxLength={3000} rows={5} value={form.issue} onChange={(event) => update('issue', event.target.value)} placeholder="Describe the fault, error messages or symptoms you have noticed." /></label>
                  <label>Preferred contact method
                    <select value={form.preferred_contact} onChange={(event) => update('preferred_contact', event.target.value)}>
                      <option value="whatsapp">WhatsApp</option>
                      <option value="phone">Phone call</option>
                      <option value="email">Email</option>
                    </select>
                  </label>
                  <label className="store-honeypot" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} /></label>
                  {error && <p className="store-form-error" role="alert">{error}</p>}
                  <button className="store-button store-button-dark" type="submit" disabled={saving}>{saving ? 'Sending request...' : 'Submit repair request'} <span aria-hidden="true">↗</span></button>
                  <p className="store-form-note">We will use your details only to respond to this repair request.</p>
                </form>
              )}
            </div>

            <aside className="store-repair-aside">
              <p className="store-eyebrow">PREFER TO TALK?</p>
              <h3>Call or message our team.</h3>
              <p>If the issue is urgent, contact us directly and include your equipment model and a short description of the problem.</p>
              <div className="store-contact-links">
                {contactDetails.phones.map((phone) => <a href={phone.href} key={phone.href}>{phone.label}</a>)}
                <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
              </div>
              <a className="store-button store-button-light" href={generalEnquiryUrl('Hello, I would like to enquire about repair services for my equipment.')} target="_blank" rel="noreferrer">Chat on WhatsApp <span aria-hidden="true">↗</span></a>
            </aside>
          </div>

          <div className="store-service-grid store-repair-services">
            {serviceAreas.map((service) => (
              <article className="store-service-card" key={service.number}>
                <span>{service.number}</span><h3>{service.title}</h3><p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
