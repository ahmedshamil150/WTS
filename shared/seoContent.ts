export interface ContentSection {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
}

export interface FaqItem {
  question: string
  answer: string
}

export interface ContentLink {
  label: string
  href: string
}

export interface SeoContentPage {
  path: string
  kind: 'service' | 'guide'
  metaTitle: string
  description: string
  eyebrow: string
  h1: string
  intro: string
  image?: string
  imageAlt?: string
  /** City served by a local service page; used in Service schema. */
  areaServed?: string
  published?: string
  updated?: string
  sections: ContentSection[]
  faqs?: FaqItem[]
  related?: ContentLink[]
}

const PUBLISHED = '2026-12-05'
const UPDATED = '2026-12-17'

/** Shared with the repairs page so the visible FAQ matches the FAQ schema. */
export const repairFaqs: FaqItem[] = [
  {
    question: 'Do you repair ultrasound machines in Pakistan?',
    answer:
      'Yes. We review ultrasound machine and probe faults for clinics, hospitals and diagnostic centres across Pakistan. Share the make, model and symptoms and we will explain the next step.',
  },
  {
    question: 'Which cities do you support?',
    answer:
      'We regularly support Rawalpindi, Islamabad, Lahore, Karachi, Peshawar, Faisalabad, Multan and other cities. Send your location and we will confirm the most practical support option.',
  },
  {
    question: 'Can you repair a probe or only the machine?',
    answer:
      'We assess probe and transducer faults as well as system faults. Photos of the probe label, connector and any visible damage help us advise on repair or replacement.',
  },
  {
    question: 'What details should I include in a repair request?',
    answer:
      'Include the machine make and model, the fault, any error message, whether the problem affects one probe or all probes, and your city. Photos or a short video are useful.',
  },
  {
    question: 'Do you supply spare parts and replacement probes?',
    answer:
      'We help source compatible spare parts, accessories and probes. Share the machine model and the part you need so we can check availability and compatibility.',
  },
]

export const servicePages: SeoContentPage[] = [
  {
    path: '/ultrasound-machine-repair-pakistan',
    kind: 'service',
    metaTitle: 'Ultrasound Machine Repair in Pakistan | WTS',
    description:
      'Ultrasound machine repair and troubleshooting for clinics and hospitals across Pakistan. Share your model and fault for a diagnosis and repair plan.',
    eyebrow: 'ULTRASOUND REPAIR SERVICES',
    h1: 'Ultrasound machine repair in Pakistan',
    intro:
      'When an ultrasound system stops working, every day offline matters. Wellness Technical Solutions helps clinics, hospitals and diagnostic centres across Pakistan diagnose faults, source compatible parts where possible and plan repairs for ultrasound machines.',
    image: '/hero-3.webp',
    imageAlt: 'Ultrasound equipment being inspected for repair',
    sections: [
      {
        heading: 'Repair support for busy diagnostic equipment',
        paragraphs: [
          'An ultrasound system is often one of the busiest pieces of equipment in a clinic. A failed probe, a blank display, a boot error or a drop in image quality can interrupt patient scheduling and leave staff explaining delays. We help teams understand the fault, decide on the most practical repair route and get the equipment back into service where possible.',
          'We discuss cart-based and portable ultrasound systems used in obstetrics and gynaecology, general abdominal imaging, cardiology, musculoskeletal and vascular applications. Share the make, model and a short description of the problem and we will tell you what information we need next.',
        ],
      },
      {
        heading: 'Common ultrasound faults we help with',
        bullets: [
          'The machine does not power on, or shuts down unexpectedly',
          'A blank, flickering or distorted display',
          'Boot errors, software messages or system freezes',
          'Poor image quality, missing elements or image artifacts',
          'A probe is not recognised, reports an error or has a damaged cable',
          'Keyboard, trackball, touchscreen or control panel faults',
          'DICOM, network, printer or storage connectivity issues',
          'Overheating, fan noise or power supply problems',
        ],
      },
      {
        heading: 'What to include in your repair request',
        bullets: [
          'The machine make and model, plus the serial number if available',
          'A clear description of the fault and when it started',
          'Any error code or on-screen message',
          'Whether the fault affects one probe or every probe',
          'Photos or a short video of the display and probe connector',
          'Your city and whether the equipment is in a clinic, hospital or mobile setup',
        ],
      },
      {
        heading: 'How the repair process works',
        paragraphs: [
          'Initial review: we discuss the symptoms and consider whether the fault is likely to be system, probe, cable, power or software related. This conversation often prevents an unnecessary visit or part order.',
          'Diagnosis: where needed, we arrange a diagnostic visit or ask for the equipment to be assessed. The right approach depends on the model, the fault and your location.',
          'Parts and quotation: if a part is required, we confirm availability and compatibility before work proceeds. You receive a clear explanation of the recommended work.',
          'Repair and testing: after repair, the system is checked for power, boot, image quality and probe recognition. We also look for anything that could cause the same fault to return.',
          'Handover: we explain what was done and what your team should monitor. For recurring faults, we can discuss a preventive maintenance plan.',
        ],
      },
      {
        heading: 'On-site support and workshop repairs',
        paragraphs: [
          'Some faults can be handled at your clinic, while others need a workshop environment and test equipment. We advise on the most practical route after reviewing the symptoms. For equipment in Rawalpindi and Islamabad, on-site visits can often be arranged. For other cities, we discuss remote troubleshooting, courier options or a visit depending on the fault and schedule.',
        ],
      },
      {
        heading: 'Service areas across Pakistan',
        paragraphs: [
          'We support healthcare teams in Rawalpindi, Islamabad, Lahore, Karachi, Peshawar, Faisalabad, Multan, Gujranwala, Sialkot, Hyderabad, Quetta, Abbottabad and other cities. Not in one of these locations? Send your city anyway. We regularly discuss support options with clinics in other parts of Pakistan.',
        ],
      },
      {
        heading: 'What helps a repair go smoothly',
        bullets: [
          'Keep a simple service history for each ultrasound system',
          'Note error messages and the conditions when they appear',
          'Avoid repeated power cycling if the machine shuts down',
          'Protect probes from drops, sharp bends and cable strain',
          'Use a stable power supply and appropriate surge protection',
          'Back up patient data where the system allows it',
        ],
      },
      {
        heading: 'Talk to our team about your ultrasound fault',
        paragraphs: [
          'Send us the machine model, a description of the problem and your location. We will review the request and explain the next step. If the issue is urgent, call or message our team directly so we can help you prioritise it.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you repair all ultrasound brands?',
        answer:
          'We review each request individually. We help with many cart-based and portable systems and will confirm whether we can support your model and fault before proceeding.',
      },
      {
        question: 'Can you repair the machine at our clinic?',
        answer:
          'Where the fault allows, on-site support can be arranged, especially in Rawalpindi and Islamabad. Some faults need a workshop assessment. We will advise after discussing the symptoms.',
      },
      {
        question: 'How long does an ultrasound repair take?',
        answer:
          'Timing depends on the fault, diagnosis and parts availability. Some issues can be resolved quickly; others need a part to be sourced. We will share the expected route before work begins.',
      },
      {
        question: 'Do you supply ultrasound spare parts?',
        answer:
          'We help source compatible spare parts and accessories. Share the machine model and the part you need so we can check availability and compatibility.',
      },
      {
        question: 'What should I do before sending the machine?',
        answer:
          'Back up patient data if the system allows it, remove and pack probes carefully, keep cables with the system and include a note describing the fault.',
      },
    ],
    related: [
      { label: 'Ultrasound repair in Rawalpindi', href: '/ultrasound-repair-rawalpindi' },
      { label: 'Ultrasound repair in Islamabad', href: '/ultrasound-repair-islamabad' },
      { label: 'Ultrasound probe repair', href: '/ultrasound-probe-repair-pakistan' },
      { label: 'Ultrasound maintenance', href: '/ultrasound-machine-maintenance-pakistan' },
      { label: 'Ultrasound machine price guide', href: '/ultrasound-machine-price-pakistan' },
      { label: 'Contact our team', href: '/contact' },
    ],
  },
  {
    path: '/ultrasound-probe-repair-pakistan',
    kind: 'service',
    metaTitle: 'Ultrasound Probe Repair in Pakistan | WTS',
    description:
      'Ultrasound probe and transducer repair support in Pakistan. Discuss image artifacts, cable damage, dead elements and compatibility before replacing a probe.',
    eyebrow: 'PROBE & TRANSDUCER SUPPORT',
    h1: 'Ultrasound probe repair in Pakistan',
    intro:
      'A probe is handled at every scan, so it is not surprising that cables, lenses and connectors take the most wear. We help clinics assess ultrasound probe faults, confirm compatibility and decide whether repair or replacement is the practical option.',
    image: '/probe.webp',
    imageAlt: 'Ultrasound probe used for diagnostic imaging',
    sections: [
      {
        heading: 'Probe faults that affect image quality',
        paragraphs: [
          'Probe problems can look like machine problems. If one probe produces a poor image while another works normally, the probe, cable or connector is the likely starting point. A careful assessment avoids replacing the wrong part.',
        ],
        bullets: [
          'Black bands, dropouts or missing image elements',
          'Weak signal, poor penetration or unexpected artifacts',
          'Cable damage, exposed wiring or a loose strain relief',
          'Lens delamination, cracks or a damaged probe face',
          'Bent or dirty connector pins',
          'The system does not recognise the probe',
          'Intermittent faults when the cable is moved',
        ],
      },
      {
        heading: 'Repair or replace?',
        paragraphs: [
          'The answer depends on the probe type, the system it belongs to, the extent of the damage, part availability and the cost of a replacement. We assess the fault and explain the options in plain terms. If a repair is not the sensible route, we will say so.',
          'For safety, do not continue scanning with a probe that has a cracked housing, exposed wiring or a damaged lens. Take it out of service and ask for an assessment.',
        ],
      },
      {
        heading: 'What to send with a probe repair request',
        bullets: [
          'The probe model or part number from the probe label',
          'The ultrasound system make and model',
          'Photos of the probe label, connector and any visible damage',
          'A description of the image problem and when it appears',
          'Whether another probe works normally on the same system',
          'Your city and the best way to contact you',
        ],
      },
      {
        heading: 'How a probe is assessed',
        paragraphs: [
          'We start with the visible condition of the housing, lens, cable, strain relief and connector. Where possible, the probe is tested on a compatible system to check recognition and image quality. The findings are then discussed with you before any repair or replacement decision.',
        ],
      },
      {
        heading: 'Probe care that prevents repeat faults',
        bullets: [
          'Support the cable with your free hand instead of pulling it',
          'Avoid sharp bends, tight coils and hanging the probe by its cable',
          'Use cleaning products approved for the probe and housing',
          'Inspect the lens, housing and cable before each use',
          'Store probes in a protective case or holder',
          'Do not immerse probes that are not rated for immersion',
        ],
      },
      {
        heading: 'Compatibility and replacement probes',
        paragraphs: [
          'Ultrasound probes are matched to systems and connectors. Before recommending a repair or a replacement, we check the probe type and system compatibility. If you are looking for an additional probe, tell us the clinical application and the system model so we can discuss suitable options.',
        ],
      },
      {
        heading: 'Probe support across Pakistan',
        paragraphs: [
          'We work with clinics and diagnostic centres in Rawalpindi, Islamabad, Lahore, Karachi, Peshawar, Faisalabad, Multan and other cities. Send the probe details and your location and we will explain the most practical next step.',
        ],
      },
      {
        heading: 'Discuss your probe fault with WTS',
        paragraphs: [
          'Share the probe model, system model and a short description of the fault. Photos of the label and connector are especially useful. Our team will review the request and respond with the next step.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can a damaged ultrasound probe be repaired?',
        answer:
          'Many probe faults can be assessed for repair, but the right answer depends on the probe type, damage and available parts. We review the details before recommending repair or replacement.',
      },
      {
        question: 'How do I know if my probe or my machine is faulty?',
        answer:
          'If another compatible probe works normally on the same system, the original probe is the likely cause. We can help confirm this during the assessment.',
      },
      {
        question: 'Do you repair all probe types?',
        answer:
          'We review each probe individually, including convex, linear and specialty probes. Send the model and fault details so we can confirm whether support is available.',
      },
      {
        question: 'How long does probe repair take?',
        answer:
          'Timing depends on the fault and parts. Some issues can be assessed quickly; others require a part to be sourced. We explain the expected timeline before work starts.',
      },
      {
        question: 'Can you help source a replacement probe?',
        answer:
          'Yes. Share the system model, the clinical application and any preferred probe type so we can discuss compatible options and current availability.',
      },
    ],
    related: [
      { label: 'Ultrasound machine repair', href: '/ultrasound-machine-repair-pakistan' },
      { label: 'Ultrasound maintenance', href: '/ultrasound-machine-maintenance-pakistan' },
      { label: 'Probe care guide', href: '/guides/ultrasound-probe-care-and-repair' },
      { label: 'Contact our team', href: '/contact' },
    ],
  },
  {
    path: '/ultrasound-machine-maintenance-pakistan',
    kind: 'service',
    metaTitle: 'Ultrasound Machine Maintenance in Pakistan | WTS',
    description:
      'Preventive ultrasound machine maintenance in Pakistan. Plan checks for probes, cables, cooling, power, controls and image quality to reduce downtime.',
    eyebrow: 'PREVENTIVE MAINTENANCE',
    h1: 'Ultrasound machine maintenance in Pakistan',
    intro:
      'Regular maintenance is cheaper than unexpected downtime. We help clinics and hospitals plan practical checks for ultrasound systems, probes and accessories so small issues are found before they interrupt patient care.',
    image: '/machines.webp',
    imageAlt: 'Ultrasound machine prepared for a maintenance check',
    sections: [
      {
        heading: 'Preventive maintenance for busy ultrasound systems',
        paragraphs: [
          'Ultrasound equipment works in demanding conditions: daily movement, cable strain, gel, dust, heat and continuous use. A maintenance routine does not need to be complicated, but it should be consistent and recorded.',
          'We help teams review the condition of the system, identify wear points and plan the next maintenance step. The scope depends on the machine type, age, usage and your clinical environment.',
        ],
      },
      {
        heading: 'What a maintenance check can include',
        bullets: [
          'Visual inspection of the system, housing and display',
          'Probe, cable, strain relief and connector checks',
          'Fan, filter and ventilation inspection',
          'Power cable and power supply checks',
          'Keyboard, trackball, touchscreen and control checks',
          'Image quality and probe recognition checks',
          'Storage, software and connectivity review',
          'Cleaning guidance and service record review',
        ],
      },
      {
        heading: 'Daily and weekly checks your team can do',
        bullets: [
          'Inspect probes and cables before use',
          'Clean probes with approved products after scanning',
          'Check that fans and vents are not blocked',
          'Look for warning messages on startup',
          'Keep liquids away from controls and connectors',
          'Report intermittent faults instead of waiting for a failure',
        ],
      },
      {
        heading: 'Probe care is part of machine care',
        paragraphs: [
          'Probes are the most frequently handled part of the system. Cable strain, drops and incorrect cleaning are common causes of avoidable damage. A simple inspection routine and correct storage can extend probe life and protect image quality.',
        ],
      },
      {
        heading: 'When to schedule a service visit',
        bullets: [
          'Image quality has changed or become inconsistent',
          'The fan is noisy or the system feels unusually warm',
          'The machine shuts down or restarts intermittently',
          'A probe is intermittently recognised',
          'The equipment has been moved or reinstalled',
          'You want a routine check before a busy clinical period',
        ],
      },
      {
        heading: 'Maintenance plans and records',
        paragraphs: [
          'A written service history helps you spot recurring faults, plan budgets and support equipment decisions. We can discuss a maintenance schedule based on your system, usage and location. Where a fault is found, we explain whether it needs immediate attention or can be monitored.',
        ],
      },
      {
        heading: 'Maintenance support across Pakistan',
        paragraphs: [
          'We support clinics and hospitals in Rawalpindi, Islamabad, Lahore, Karachi, Peshawar, Faisalabad, Multan, Gujranwala, Sialkot and other cities. Share your system details and location to discuss a practical maintenance plan.',
        ],
      },
      {
        heading: 'Plan your ultrasound maintenance',
        paragraphs: [
          'Tell us the machine model, how often it is used and any current symptoms. We will help you decide what to check first and whether a visit or remote discussion is appropriate.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How often should an ultrasound machine be serviced?',
        answer:
          'The right interval depends on usage, environment and the manufacturer’s guidance. Many busy clinics benefit from a planned check at least once a year, with more frequent checks for high-use or mobile systems.',
      },
      {
        question: 'Do you offer annual maintenance contracts?',
        answer:
          'We can discuss a maintenance schedule based on your equipment and location. Contact us with the system details and current condition so we can explain the available options.',
      },
      {
        question: 'Can maintenance be done at our clinic?',
        answer:
          'Many routine checks can be arranged on site. More involved work may need a workshop assessment. We will advise after discussing the system and the checks required.',
      },
      {
        question: 'What does a preventive maintenance visit include?',
        answer:
          'The scope is agreed in advance. It can include visual inspection, probe and cable checks, cooling and power checks, control checks and an image quality review.',
      },
      {
        question: 'Do you maintain portable ultrasound machines?',
        answer:
          'Yes. Portable systems have specific wear points such as cables, connectors, batteries and protective housings. Share the model and usage pattern so we can tailor the check.',
      },
    ],
    related: [
      { label: 'Ultrasound machine repair', href: '/ultrasound-machine-repair-pakistan' },
      { label: 'Ultrasound probe repair', href: '/ultrasound-probe-repair-pakistan' },
      { label: 'Maintenance checklist', href: '/guides/ultrasound-machine-maintenance-checklist' },
      { label: 'Contact our team', href: '/contact' },
    ],
  },
  {
    path: '/ultrasound-machine-price-pakistan',
    kind: 'service',
    metaTitle: 'Ultrasound Machine Price in Pakistan | WTS',
    description:
      'Understand what affects ultrasound machine prices in Pakistan, from system type and probes to warranty and after-sales support. Request a quote from WTS.',
    eyebrow: 'BUYING & PRICING GUIDANCE',
    h1: 'Ultrasound machine price in Pakistan',
    intro:
      'There is no single price for an ultrasound machine. Two systems that look similar can differ in probes, imaging features, warranty, installation and support. This guide explains the factors that shape a quote so you can compare options properly.',
    image: '/hero-1.webp',
    imageAlt: 'Ultrasound machine displayed for a buying decision',
    sections: [
      {
        heading: 'What affects the price of an ultrasound machine?',
        bullets: [
          'New or refurbished condition, and the age of the system',
          'Portable, laptop-style or cart-based configuration',
          'Brand, model and available service support',
          'The number and type of probes included',
          'Imaging features such as colour Doppler and specialty applications',
          'Display size, battery, storage and connectivity options',
          'Warranty, installation, training and after-sales support',
          'Shipping, import duties and delivery location',
        ],
      },
      {
        heading: 'Typical system categories',
        paragraphs: [
          'Portable and entry-level systems are often chosen for primary care, small clinics and point-of-care use where space and budget are limited. They usually have fewer probe ports and a smaller feature set.',
          'Mid-range cart-based systems are common in general imaging, obstetrics and gynaecology, abdominal and vascular work. They offer more probe options, a larger display and a broader feature set.',
          'Higher-end systems add advanced imaging, premium probes and specialty applications. Refurbished systems can offer a lower upfront cost, but condition, warranty and parts availability need careful review.',
        ],
      },
      {
        heading: 'Why request a quote instead of relying on a list price',
        paragraphs: [
          'A useful quote reflects the configuration you will actually use: the probes, the clinical applications, installation, training, warranty and support. A low headline price can become expensive if it excludes the probe you need or the service support you expect.',
        ],
      },
      {
        heading: 'How to compare ultrasound machine quotes',
        bullets: [
          'Which probes are included, and are they compatible with your applications?',
          'What warranty applies, and what is excluded?',
          'Are installation, demonstration and training included?',
          'What is the process for service, spare parts and response time?',
          'Are software licences and updates included?',
          'Are delivery, taxes and import duties included?',
          'Can you see the system working before you decide?',
        ],
      },
      {
        heading: 'Buying for a clinic in Pakistan',
        paragraphs: [
          'Start with the clinical need rather than the brochure. Consider the examinations you perform most often, patient volume, room size, power stability, portability and who will use the system. Then match the probes and features to those needs.',
          'It is also worth planning the total cost of ownership: probe protection, maintenance, consumables, training and the availability of parts. A system that is well supported locally is often a better long-term choice than a marginally cheaper alternative with uncertain support.',
        ],
      },
      {
        heading: 'Request a current ultrasound machine quote',
        paragraphs: [
          'Tell us the clinical applications, preferred system type, probe requirements, budget range and your city. We will discuss suitable options and current availability. If you already have a quote, we can help you review what is included.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the price of an ultrasound machine in Pakistan?',
        answer:
          'Prices vary widely by system type, probes, features and condition. We provide a quote based on the configuration you need rather than a single list price.',
      },
      {
        question: 'Do you sell new and used ultrasound machines?',
        answer:
          'Availability changes. Tell us your preferred configuration and budget and we will confirm what is currently available and what support is included.',
      },
      {
        question: 'Can I buy ultrasound probes separately?',
        answer:
          'Yes, probe availability depends on the system and connector type. Share your machine model and the clinical application so we can discuss compatible options.',
      },
      {
        question: 'Do you provide installation and training?',
        answer:
          'Installation and training can be discussed as part of the quotation. Tell us your location and the system you are considering so the scope can be confirmed.',
      },
      {
        question: 'Can I get a quote without visiting your office?',
        answer:
          'Yes. Share your requirements by phone, WhatsApp or email. We can discuss the configuration remotely and arrange a demonstration where appropriate.',
      },
    ],
    related: [
      { label: 'Browse ultrasound machines', href: '/products/category/machines' },
      { label: 'Ultrasound buying guide', href: '/guides/ultrasound-machine-buying-guide-pakistan' },
      { label: 'Ultrasound machine repair', href: '/ultrasound-machine-repair-pakistan' },
      { label: 'Contact our team', href: '/contact' },
    ],
  },
  {
    path: '/ultrasound-repair-rawalpindi',
    kind: 'service',
    metaTitle: 'Ultrasound Repair in Rawalpindi | WTS',
    description:
      'Ultrasound machine and probe repair in Rawalpindi. Local assessment, spare parts and preventive maintenance for clinics, hospitals and diagnostic centres.',
    eyebrow: 'RAWALPINDI ULTRASOUND SUPPORT',
    h1: 'Ultrasound repair in Rawalpindi',
    areaServed: 'Rawalpindi',
    intro:
      'Wellness Technical Solutions is based in Rawalpindi, so clinics and diagnostic centres in the city can discuss an ultrasound fault, arrange an assessment and get practical advice without sending equipment across the country. We support machines, probes and everyday imaging accessories used across Rawalpindi.',
    image: '/hero-3.webp',
    imageAlt: 'Ultrasound machine repair support in Rawalpindi',
    sections: [
      {
        heading: 'Local support for Rawalpindi clinics',
        paragraphs: [
          'Our team works from Peshawar Road and supports healthcare providers across Rawalpindi, including Satellite Town, Saddar, Chaklala, Bahria Town, DHA, Adiala Road, Scheme 3 and the Murree Road corridor. Because the city is our home base, it is usually practical to discuss the fault, review photos or video, and agree whether an on-site visit or a workshop assessment makes more sense.',
          'We work with small clinics, standalone diagnostic centres and larger facilities that need a second opinion on a machine or probe fault. If your equipment is still under another service contract, tell us so we can avoid duplicating work.',
        ],
      },
      {
        heading: 'Faults we assess in Rawalpindi',
        bullets: [
          'Machines that do not power on, restart or freeze during a scan',
          'Blank, flickering or dim displays and monitor faults',
          'Image quality loss, artifacts or missing image elements',
          'Probes that are not recognised, have cable damage or show dropouts',
          'Keyboard, trackball and control panel problems',
          'DICOM, printer, storage and network connection issues',
          'Preventive maintenance and probe care checks',
        ],
      },
      {
        heading: 'On-site visit or workshop repair?',
        paragraphs: [
          'Some faults can be diagnosed at the clinic: a loose cable, a probe connector, a display setting or a power issue. Others need a workshop assessment and possibly a replacement part. After we discuss the symptoms, we explain which route is likely and what it will involve. There is no benefit in moving a machine unnecessarily, so we aim for the least disruptive option that solves the problem.',
        ],
      },
      {
        heading: 'Parts, probes and accessories',
        paragraphs: [
          'When a repair needs a part, we check compatibility against the machine model before ordering. We also help source replacement probes, probe holders, gel, cleaning supplies and other accessories used in daily scanning. For older systems, availability can vary, so send the model and part details early.',
        ],
      },
      {
        heading: 'Before you book a repair',
        bullets: [
          'Note the machine make, model and serial number',
          'Describe the fault and when it started',
          'Check whether another probe works on the same system',
          'Photograph any error message, damaged cable or probe label',
          'Tell us your area of Rawalpindi and the best contact number',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you visit clinics in Rawalpindi?',
        answer:
          'Yes, on-site support can be arranged in Rawalpindi depending on the fault and schedule. Share the machine model and symptoms so we can confirm the best approach.',
      },
      {
        question: 'Can you repair a probe in Rawalpindi?',
        answer:
          'We assess probe faults locally and explain whether repair or replacement is the practical option. Photos of the probe label, connector and damage help us advise before you travel.',
      },
      {
        question: 'How quickly can you respond?',
        answer:
          'Response depends on the fault, parts and current schedule. Rawalpindi and Islamabad requests are usually the easiest to arrange quickly. We confirm timing when we understand the problem.',
      },
      {
        question: 'Do you support used ultrasound machines?',
        answer:
          'Yes. We help with used cart-based and portable systems, including fault diagnosis, parts guidance and preventive maintenance, subject to model support and part availability.',
      },
    ],
    related: [
      { label: 'Ultrasound machine repair', href: '/ultrasound-machine-repair-pakistan' },
      { label: 'Ultrasound repair in Islamabad', href: '/ultrasound-repair-islamabad' },
      { label: 'Ultrasound probe repair', href: '/ultrasound-probe-repair-pakistan' },
      { label: 'Contact our team', href: '/contact' },
    ],
  },
  {
    path: '/ultrasound-repair-islamabad',
    kind: 'service',
    metaTitle: 'Ultrasound Repair in Islamabad | WTS',
    description:
      'Ultrasound machine and probe repair in Islamabad. Support for clinics in the F, G and I sectors, Blue Area and DHA, with parts guidance and maintenance.',
    eyebrow: 'ISLAMABAD ULTRASOUND SUPPORT',
    h1: 'Ultrasound repair in Islamabad',
    areaServed: 'Islamabad',
    intro:
      'Islamabad clinics often run compact, high-use ultrasound systems where a failed probe or a display fault interrupts a full appointment list. Wellness Technical Solutions supports Islamabad practices from our Rawalpindi base, with fault review, on-site assessment where practical and workshop repair when a part or bench test is needed.',
    image: '/hero-2.webp',
    imageAlt: 'Ultrasound equipment service for an Islamabad clinic',
    sections: [
      {
        heading: 'Support across Islamabad',
        paragraphs: [
          'We work with clinics, specialist practices and diagnostic centres in Blue Area, the F and G sectors, I-8, H-9, DHA, Bahria Enclave, Gulberg and surrounding areas. Being in the twin city means an Islamabad request can often be reviewed the same working day, and a visit can be planned without a long travel delay.',
          'Private clinics, fertility practices, cardiology set-ups and general diagnostic centres each use ultrasound differently. Tell us the clinical application as well as the model, because it helps us understand which probe or setting is most likely to be involved.',
        ],
      },
      {
        heading: 'Common Islamabad service requests',
        bullets: [
          'A probe is not detected or only works intermittently',
          'Image quality has dropped on one probe or across the system',
          'The machine will not boot, restarts or shows an error message',
          'The monitor is blank, dim or flickering',
          'The trackball, touchscreen or keyboard is unresponsive',
          'The system cannot send studies over DICOM or to a printer',
          'A preventive maintenance check before a busy season',
        ],
      },
      {
        heading: 'What we need to diagnose the fault',
        paragraphs: [
          'A short description of the symptoms is the best starting point. Photos of the error screen, the probe label and the connector help narrow the cause. If the fault is intermittent, a short video showing what happens when the cable is moved can save a lot of guesswork. We will tell you if a visit, a workshop assessment or a simple settings change is the sensible next step.',
        ],
      },
      {
        heading: 'Repair, replacement or maintenance',
        paragraphs: [
          'Not every fault needs a new part. Sometimes a connector, cable or configuration issue is the cause. When a part is required, we confirm compatibility with the system before proceeding. For clinics with several machines, we can also discuss a maintenance schedule that covers probe inspection, cleaning checks and routine system checks.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you cover all Islamabad sectors?',
        answer:
          'We support clinics across Islamabad, including the F, G and I sectors, Blue Area, DHA and nearby areas. Share your location when you contact us so we can confirm the practical arrangement.',
      },
      {
        question: 'Can you come to our clinic in Islamabad?',
        answer:
          'On-site support can be arranged where the fault allows. Some issues need a workshop assessment. We discuss the symptoms first and recommend the least disruptive route.',
      },
      {
        question: 'Do you repair ultrasound probes as well as machines?',
        answer:
          'Yes. We assess probe faults, cable damage, connector problems and image artifacts, and explain whether repair or replacement is the better option.',
      },
      {
        question: 'Can you help source a replacement probe for an Islamabad clinic?',
        answer:
          'Yes. Send the system make, model, connector details and the clinical application so we can check compatible probe options and availability.',
      },
    ],
    related: [
      { label: 'Ultrasound repair in Rawalpindi', href: '/ultrasound-repair-rawalpindi' },
      { label: 'Ultrasound machine repair', href: '/ultrasound-machine-repair-pakistan' },
      { label: 'Ultrasound probe repair', href: '/ultrasound-probe-repair-pakistan' },
      { label: 'Contact our team', href: '/contact' },
    ],
  },
  {
    path: '/ultrasound-repair-lahore',
    kind: 'service',
    metaTitle: 'Ultrasound Repair in Lahore | WTS',
    description:
      'Ultrasound machine and probe repair for Lahore clinics and diagnostic centres. Fault review, parts guidance, workshop repair and maintenance support.',
    eyebrow: 'LAHORE ULTRASOUND SUPPORT',
    h1: 'Ultrasound repair in Lahore',
    areaServed: 'Lahore',
    intro:
      'Lahore has a dense network of clinics, fertility centres and diagnostic laboratories, many running ultrasound systems for long hours. Wellness Technical Solutions supports Lahore practices with fault review, parts guidance and repair coordination, so a machine or probe problem does not stall the appointment list for longer than necessary.',
    image: '/hero-3.webp',
    imageAlt: 'Ultrasound repair coordination for a Lahore diagnostic centre',
    sections: [
      {
        heading: 'How Lahore support works',
        paragraphs: [
          'Because our workshop is in Rawalpindi, Lahore requests usually begin with a detailed remote review. We ask for the machine model, the fault, photos or a short video, and whether another probe behaves normally. From there we can often identify the likely cause and explain whether a part, a workshop repair or a local check is the right next step.',
          'For larger facilities or multi-site groups, we can coordinate a structured assessment and discuss maintenance planning. Clinics in Johar Town, Gulberg, Model Town, DHA, Faisal Town, Wapda Town and nearby areas contact us regularly for equipment and support questions.',
        ],
      },
      {
        heading: 'Faults we help Lahore clinics with',
        bullets: [
          'Probe recognition errors and intermittent probe faults',
          'Image artifacts, dropouts and reduced penetration',
          'Power, boot and software start-up problems',
          'Display and monitor faults',
          'Control panel, trackball and touchscreen issues',
          'DICOM, storage and printing problems',
          'Spare parts, replacement probes and accessories',
        ],
      },
      {
        heading: 'Sending equipment from Lahore',
        paragraphs: [
          'If a workshop repair is needed, we explain how to pack the machine or probe safely before dispatch. Remove probes carefully, protect the connector, keep cables with the system and include a note describing the fault. We confirm the assessment route and expected timeline before work begins so there are no surprises.',
        ],
      },
      {
        heading: 'Parts and compatibility checks',
        paragraphs: [
          'Older systems can be harder to source parts for, so model and part details matter. We check compatibility before ordering and tell you when a repair is unlikely to be economic. That honesty is more useful than a part that does not fit or a repair that does not last.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you visit Lahore for ultrasound repairs?',
        answer:
          'Support is arranged case by case. Many faults can be reviewed remotely first, and workshop repair can be coordinated when needed. Share the model and symptoms so we can explain the options.',
      },
      {
        question: 'Can you repair a probe from Lahore?',
        answer:
          'Yes, probe assessment can be coordinated. Photos of the label, connector and damage help us advise before you send anything.',
      },
      {
        question: 'How do I pack an ultrasound machine for transport?',
        answer:
          'Use the original crate or a padded case where possible, remove and protect probes, secure cables and include a written fault note. We can guide you before dispatch.',
      },
      {
        question: 'Do you supply ultrasound parts in Lahore?',
        answer:
          'We help source compatible parts and accessories, subject to model and availability. Send the machine model and the part you need for a compatibility check.',
      },
    ],
    related: [
      { label: 'Ultrasound machine repair', href: '/ultrasound-machine-repair-pakistan' },
      { label: 'Ultrasound probe repair', href: '/ultrasound-probe-repair-pakistan' },
      { label: 'Ultrasound maintenance', href: '/ultrasound-machine-maintenance-pakistan' },
      { label: 'Contact our team', href: '/contact' },
    ],
  },
  {
    path: '/ultrasound-repair-karachi',
    kind: 'service',
    metaTitle: 'Ultrasound Repair in Karachi | WTS',
    description:
      'Ultrasound machine and probe repair support for Karachi clinics and hospitals. Fault diagnosis, parts guidance and maintenance for coastal conditions.',
    eyebrow: 'KARACHI ULTRASOUND SUPPORT',
    h1: 'Ultrasound repair in Karachi',
    areaServed: 'Karachi',
    intro:
      'Karachi clinics deal with high patient volumes and a coastal climate that is hard on cables, connectors and probe housings. Wellness Technical Solutions supports Karachi practices with structured fault review, parts guidance and repair coordination for ultrasound machines and probes.',
    image: '/probe.webp',
    imageAlt: 'Ultrasound probe and machine support for Karachi clinics',
    sections: [
      {
        heading: 'Remote review first, repair when it makes sense',
        paragraphs: [
          'Most Karachi requests start with a detailed conversation. We ask for the system model, the probe model, the exact symptom and any error message. Photos of the probe label, connector and cable are especially useful. This review often separates a probe fault from a system fault before anyone ships equipment across the country.',
          'We support clinics and diagnostic centres in Clifton, Saddar, Gulshan-e-Iqbal, North Nazimabad, PECHS, DHA, Korangi and surrounding areas. For multi-branch practices, we can discuss a consistent maintenance approach across sites.',
        ],
      },
      {
        heading: 'Coastal conditions and probe care',
        paragraphs: [
          'Humidity, salt air and frequent cleaning can shorten the life of probe cables and connectors. Check strain reliefs for cracks, keep connectors clean and dry, and avoid hanging probes by their cables. If a probe has a damaged housing or exposed wiring, stop using it and arrange an assessment.',
        ],
        bullets: [
          'Inspect cables and strain reliefs regularly',
          'Dry connectors before connecting them',
          'Use cleaning products approved for the probe housing',
          'Store probes in a holder or case, not on the scanner',
          'Replace damaged probe holders before they trap gel or fluid',
        ],
      },
      {
        heading: 'Common faults we review',
        bullets: [
          'Probe dropouts, black bands and image artifacts',
          'Machines that fail to power on or restart mid-scan',
          'Display, monitor and touchscreen faults',
          'Error messages during boot or probe selection',
          'DICOM, network and storage failures',
          'Worn control panels and trackballs',
        ],
      },
      {
        heading: 'Getting a Karachi repair started',
        paragraphs: [
          'Send the machine make and model, the probe model if relevant, your area of Karachi and the best contact number. Tell us whether the fault affects one probe or every probe. We will explain whether a remote fix, a local check, a part or a workshop repair is the practical route.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you support clinics in Karachi?',
        answer:
          'Yes. Karachi clinics contact us for fault review, parts guidance and repair coordination. We confirm the practical route after understanding the model and fault.',
      },
      {
        question: 'Why do probes fail more often in coastal cities?',
        answer:
          'Humidity, salt air and repeated cleaning can stress cables, connectors and housings. Regular inspection and correct storage help reduce avoidable damage.',
      },
      {
        question: 'Can you assess a probe without visiting Karachi?',
        answer:
          'Often yes. Clear photos of the label, connector and damage, plus a description of the image problem, let us advise on the likely cause and next step.',
      },
      {
        question: 'Do you supply replacement probes for Karachi systems?',
        answer:
          'We help source compatible probes subject to system model, connector and availability. Send the details so we can check suitable options.',
      },
    ],
    related: [
      { label: 'Ultrasound probe repair', href: '/ultrasound-probe-repair-pakistan' },
      { label: 'Ultrasound machine repair', href: '/ultrasound-machine-repair-pakistan' },
      { label: 'Probe care guide', href: '/guides/ultrasound-probe-care-and-repair' },
      { label: 'Contact our team', href: '/contact' },
    ],
  },
  {
    path: '/ultrasound-repair-peshawar',
    kind: 'service',
    metaTitle: 'Ultrasound Repair in Peshawar | WTS',
    description:
      'Ultrasound machine and probe repair support for Peshawar clinics and hospitals. Fault review, spare parts guidance and maintenance planning.',
    eyebrow: 'PESHAWAR ULTRASOUND SUPPORT',
    h1: 'Ultrasound repair in Peshawar',
    areaServed: 'Peshawar',
    intro:
      'Peshawar clinics and hospitals need dependable ultrasound uptime, often with limited backup equipment. Wellness Technical Solutions supports Peshawar practices with fault review, parts guidance and repair coordination for machines and probes, with clear advice before any equipment is moved.',
    image: '/hero-2.webp',
    imageAlt: 'Ultrasound machine support for a Peshawar clinic',
    sections: [
      {
        heading: 'Support for Peshawar healthcare providers',
        paragraphs: [
          'We work with clinics, diagnostic centres and hospital departments in Peshawar, including University Road, Hayatabad, Saddar, Gulbahar, Kohat Road and surrounding areas. Requests usually begin with a phone or WhatsApp conversation, followed by photos or a short video of the fault. That first review helps avoid unnecessary travel and points to the right repair route.',
          'Because Peshawar is a longer journey from our Rawalpindi workshop, accurate information at the start matters. Tell us the machine model, the probe model, the exact symptom and whether the system shows an error code.',
        ],
      },
      {
        heading: 'Faults we review for Peshawar clinics',
        bullets: [
          'Probe not recognised or working intermittently',
          'Image quality loss, artifacts or missing elements',
          'Machine power, boot and restart problems',
          'Monitor, display and touchscreen faults',
          'Control panel and trackball faults',
          'DICOM, printing and storage issues',
          'Preventive maintenance and probe inspection',
        ],
      },
      {
        heading: 'Planning a repair from Peshawar',
        paragraphs: [
          'After the initial review, we explain whether the fault is likely to be a probe, cable, connector, power or software issue. If a workshop repair is needed, we discuss packing, transport and the expected timeline before dispatch. If a part is required, we confirm compatibility first so the equipment is not opened twice.',
        ],
      },
      {
        heading: 'What to include in your first message',
        bullets: [
          'Machine make, model and serial number',
          'Probe model or part number from the label',
          'A description of the fault and when it started',
          'Any error message on screen',
          'Photos of the display, probe label and connector',
          'Your area of Peshawar and a contact number',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you support Peshawar clinics remotely?',
        answer:
          'Yes. We can review the fault from photos, video and a description, then explain whether a part, a local check or a workshop repair is the next step.',
      },
      {
        question: 'Can you repair probes from Peshawar?',
        answer:
          'We assess probe faults and advise on repair or replacement. Send the probe model and photos of the label, connector and any damage.',
      },
      {
        question: 'How do we send equipment from Peshawar?',
        answer:
          'We explain packing and transport before dispatch. Protect probes and connectors, keep cables with the system and include a written fault note.',
      },
      {
        question: 'Do you supply parts and accessories in Peshawar?',
        answer:
          'We help source compatible parts, probes and accessories subject to model and availability. Share the details so we can check options.',
      },
    ],
    related: [
      { label: 'Ultrasound machine repair', href: '/ultrasound-machine-repair-pakistan' },
      { label: 'Ultrasound probe repair', href: '/ultrasound-probe-repair-pakistan' },
      { label: 'Ultrasound maintenance', href: '/ultrasound-machine-maintenance-pakistan' },
      { label: 'Contact our team', href: '/contact' },
    ],
  },
  {
    path: '/ultrasound-repair-faisalabad',
    kind: 'service',
    metaTitle: 'Ultrasound Repair in Faisalabad | WTS',
    description:
      'Ultrasound machine and probe repair support for Faisalabad clinics and diagnostic centres. Fault review, parts guidance and maintenance planning.',
    eyebrow: 'FAISALABAD ULTRASOUND SUPPORT',
    h1: 'Ultrasound repair in Faisalabad',
    areaServed: 'Faisalabad',
    intro:
      'Faisalabad clinics, maternity centres and diagnostic laboratories run busy appointment lists, often with a small number of ultrasound systems covering a high patient volume. Wellness Technical Solutions helps Faisalabad practices review machine and probe faults, check part compatibility and plan a practical repair route.',
    image: '/hero-3.webp',
    imageAlt: 'Ultrasound equipment repair support for Faisalabad healthcare providers',
    sections: [
      {
        heading: 'Supporting Faisalabad healthcare providers',
        paragraphs: [
          'We work with private clinics, fertility and maternity practices, and diagnostic centres in Madina Town, Peoples Colony, D Ground, Susan Road, Canal Road, Sargodha Road, Jaranwala Road and surrounding areas. Because Faisalabad is a short drive from Lahore and the motorway network, transport and visit options can be discussed alongside remote fault review.',
          'Tell us the equipment make, model, the clinical application and the exact symptom. That detail helps us work out whether the fault is likely to sit with a probe, cable, connector, display, power supply or system setting before any equipment moves.',
        ],
      },
      {
        heading: 'Faults we help Faisalabad clinics review',
        bullets: [
          'A probe that is not recognised or cuts out during a scan',
          'Image quality loss, black bands, artifacts or poor penetration',
          'Machines that do not power on, restart or show a boot error',
          'Blank, dim or flickering displays',
          'Keyboard, trackball and touchscreen problems',
          'DICOM, printer and study storage issues',
          'Routine probe inspection and preventive maintenance planning',
        ],
      },
      {
        heading: 'How a Faisalabad repair is coordinated',
        paragraphs: [
          'Most requests begin with a phone or WhatsApp conversation and a few photos or a short video. If the symptoms point to a simple probe, cable or configuration issue, we explain the checks your team can make safely without opening the machine. If a workshop assessment is needed, we describe how to pack the system and probes before dispatch.',
          'For larger clinics and diagnostic groups in Faisalabad, we can review several machines together and discuss which faults need urgent attention and which can wait for a planned maintenance slot.',
        ],
      },
      {
        heading: 'Parts, replacement probes and ongoing care',
        paragraphs: [
          'When a repair needs a part, we check the model and part number before ordering because compatibility varies across brands and generations. We also help source compatible probes and accessories and explain the difference between repair and replacement when a probe is damaged.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you support ultrasound repairs in Faisalabad?',
        answer:
          'Yes. Faisalabad clinics contact us for fault review, parts guidance and repair coordination. Share the machine and probe details and we will explain the next practical step.',
      },
      {
        question: 'Can you assess a probe from Faisalabad?',
        answer:
          'Yes. Clear photos of the probe label, connector and any damage, plus a description of the image problem, usually let us advise whether repair or replacement is the better route.',
      },
      {
        question: 'How is an ultrasound machine transported from Faisalabad for repair?',
        answer:
          'We explain packing before dispatch: remove and protect probes, secure cables, use the original crate or a padded case and include a written note describing the fault.',
      },
      {
        question: 'Do you offer maintenance plans for Faisalabad clinics?',
        answer:
          'We can discuss a maintenance schedule based on the machine type, usage and location, covering probe checks, cooling, controls and image quality review.',
      },
    ],
    related: [
      { label: 'Ultrasound machine repair', href: '/ultrasound-machine-repair-pakistan' },
      { label: 'Ultrasound probe repair', href: '/ultrasound-probe-repair-pakistan' },
      { label: 'Ultrasound repair in Lahore', href: '/ultrasound-repair-lahore' },
      { label: 'Ultrasound maintenance', href: '/ultrasound-machine-maintenance-pakistan' },
      { label: 'Contact our team', href: '/contact' },
    ],
  },
  {
    path: '/ultrasound-repair-multan',
    kind: 'service',
    metaTitle: 'Ultrasound Repair in Multan | WTS',
    description:
      'Ultrasound machine and probe repair support for Multan clinics, hospitals and diagnostic centres. Fault review, parts checks and heat-aware maintenance.',
    eyebrow: 'MULTAN ULTRASOUND SUPPORT',
    h1: 'Ultrasound repair in Multan',
    areaServed: 'Multan',
    intro:
      'Multan clinics contend with high summer temperatures, dust and long scanning hours. Those conditions put extra strain on cooling fans, vents, probes and cables. Wellness Technical Solutions supports Multan healthcare providers with structured fault review, compatibility checks and practical maintenance guidance.',
    image: '/hero-2.webp',
    imageAlt: 'Ultrasound machine service support for a Multan clinic',
    sections: [
      {
        heading: 'Support across Multan',
        paragraphs: [
          'We work with clinics, maternity centres, hospitals and diagnostic labs in Bosan Road, Gulgasht Colony, Shah Rukn-e-Alam, Mumtazabad, Model Town, Cantt and along the Northern Bypass. Send us the system make, model, probe details and a description of the fault so we can advise on the likely cause before arranging any transport.',
          'Because Multan is a longer journey from our Rawalpindi workshop, a clear first review is especially useful. Photos of the display, probe label and connector, or a short video of an intermittent fault, often save a wasted trip.',
        ],
      },
      {
        heading: 'Common faults in hot, dusty clinical environments',
        bullets: [
          'Machines that overheat, shut down or make unusual fan noise',
          'Probes with intermittent dropouts or cable strain',
          'Image artifacts, black bands or reduced penetration',
          'Systems that fail to boot or display error messages',
          'Display, touchscreen and control panel faults',
          'Storage, printing and DICOM connectivity issues',
        ],
      },
      {
        heading: 'Cooling, dust and probe care',
        paragraphs: [
          'Keep vents, fan grilles and filters clear of dust and make sure the machine is not pushed against a wall or curtain that blocks airflow. Use a stable power supply, avoid running cables across walkways and store probes in a holder or case rather than hanging them by the cable.',
          'During a maintenance discussion, we look at the machine environment as well as the equipment itself. A simple cleaning and inspection routine can prevent avoidable overheating and connector problems.',
        ],
      },
      {
        heading: 'Planning a repair from Multan',
        paragraphs: [
          'After the initial review, we explain whether the fault is likely to need a probe, a cable, a part or a workshop assessment. If a part is required, we confirm compatibility and availability before you send anything. Transport and packing guidance is shared upfront so the equipment arrives safely.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you support clinics in Multan?',
        answer:
          'Yes. We review ultrasound machine and probe faults for Multan clinics remotely and coordinate parts guidance, workshop repair or visit options case by case.',
      },
      {
        question: 'Why does my ultrasound machine overheat in summer?',
        answer:
          'Blocked vents, dust build-up, high room temperature and fan wear are common causes. Switch the system off safely and arrange an inspection rather than ignoring repeated shutdowns.',
      },
      {
        question: 'Can you help with a probe fault in Multan?',
        answer:
          'Send the probe and system models plus photos of the label, connector and cable. We will explain whether a repair, replacement or simple check is the sensible next step.',
      },
      {
        question: 'Do you supply spare parts in Multan?',
        answer:
          'We help source compatible parts subject to model and availability. Share the machine model and the part you need so we can check options before ordering.',
      },
    ],
    related: [
      { label: 'Ultrasound machine repair', href: '/ultrasound-machine-repair-pakistan' },
      { label: 'Ultrasound probe repair', href: '/ultrasound-probe-repair-pakistan' },
      { label: 'Ultrasound maintenance', href: '/ultrasound-machine-maintenance-pakistan' },
      { label: 'Ultrasound repair in Faisalabad', href: '/ultrasound-repair-faisalabad' },
      { label: 'Contact our team', href: '/contact' },
    ],
  },
  {
    path: '/ultrasound-repair-gujranwala',
    kind: 'service',
    metaTitle: 'Ultrasound Repair in Gujranwala | WTS',
    description:
      'Ultrasound machine and probe repair support for Gujranwala clinics and diagnostic centres. Fault review, parts guidance and preventive maintenance.',
    eyebrow: 'GUJRANWALA ULTRASOUND SUPPORT',
    h1: 'Ultrasound repair in Gujranwala',
    areaServed: 'Gujranwala',
    intro:
      'Gujranwala’s growing private clinics and diagnostic centres rely on compact and cart-based ultrasound systems that often work long hours. Wellness Technical Solutions supports Gujranwala practices with fault review, parts compatibility checks and practical advice on repair or replacement.',
    image: '/hero-3.webp',
    imageAlt: 'Ultrasound system repair coordination for Gujranwala clinics',
    sections: [
      {
        heading: 'Supporting Gujranwala clinics',
        paragraphs: [
          'We work with clinics, imaging centres and hospital departments in Satellite Town, Peoples Colony, DC Colony, Model Town, Wapda Town, GT Road and Sialkot Road. Being on the Islamabad–Lahore corridor makes it practical to coordinate a review and, where needed, transport the equipment for a workshop assessment.',
          'Share the system make and model, the probe model if the image is affected, and a clear description of the fault. Tell us if the issue is constant or intermittent, and whether another probe behaves normally on the same machine.',
        ],
      },
      {
        heading: 'Faults we help with',
        bullets: [
          'Probe recognition errors or intermittent image loss',
          'Artifacts, dark areas or weak image penetration',
          'Machine power, boot and restart faults',
          'Network, DICOM and printing problems',
          'Monitor and touchscreen issues',
          'Worn trackballs, keyboards and control panels',
          'Probe and machine maintenance checks',
        ],
      },
      {
        heading: 'From first review to repair',
        paragraphs: [
          'The initial conversation helps narrow the cause. Photos or a short video show what happens on screen and how the cable behaves when moved. If the fault is likely to be a probe, cable or connector, we explain whether a repair is realistic compared with replacement. If the machine itself needs attention, we discuss the workshop route and expected timeline.',
        ],
      },
      {
        heading: 'Keeping Gujranwala systems reliable',
        paragraphs: [
          'Probes take the most daily wear, so regular checks of the lens, housing, cable and connector matter. Keep vents clear, use approved cleaning products and avoid pulling the cable to disconnect a probe. A simple service log helps spot recurring faults before they cause a full shutdown.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you repair ultrasound equipment from Gujranwala?',
        answer:
          'Yes. We review faults remotely, guide parts compatibility and coordinate workshop repair or visit options depending on the machine, fault and schedule.',
      },
      {
        question: 'Can a probe with cable damage be repaired?',
        answer:
          'Sometimes, depending on the probe model and extent of damage. Send photos of the cable, strain relief and connector so we can advise before you send it.',
      },
      {
        question: 'How do I know if the probe or the machine is faulty?',
        answer:
          'If a second compatible probe works normally on the same system, the original probe is the likely cause. We can help confirm this during the review.',
      },
      {
        question: 'Do you provide spare parts in Gujranwala?',
        answer:
          'We help source compatible spare parts, probes and accessories subject to model and availability. Share the model and part details for a compatibility check.',
      },
    ],
    related: [
      { label: 'Ultrasound machine repair', href: '/ultrasound-machine-repair-pakistan' },
      { label: 'Ultrasound probe repair', href: '/ultrasound-probe-repair-pakistan' },
      { label: 'Ultrasound repair in Sialkot', href: '/ultrasound-repair-sialkot' },
      { label: 'Ultrasound repair in Lahore', href: '/ultrasound-repair-lahore' },
      { label: 'Contact our team', href: '/contact' },
    ],
  },
  {
    path: '/ultrasound-repair-sialkot',
    kind: 'service',
    metaTitle: 'Ultrasound Repair in Sialkot | WTS',
    description:
      'Ultrasound machine and probe repair support for Sialkot clinics and diagnostic centres. Fault review, parts guidance, probe care and maintenance planning.',
    eyebrow: 'SIALKOT ULTRASOUND SUPPORT',
    h1: 'Ultrasound repair in Sialkot',
    areaServed: 'Sialkot',
    intro:
      'Clinics and diagnostic centres in Sialkot need dependable ultrasound equipment for busy outpatient schedules, often with portable systems moving between rooms. Wellness Technical Solutions supports Sialkot practices with fault review, probe care guidance, parts checks and repair coordination.',
    image: '/hero-2.webp',
    imageAlt: 'Ultrasound equipment repair support for Sialkot healthcare clinics',
    sections: [
      {
        heading: 'Support across Sialkot',
        paragraphs: [
          'We support clinics, diagnostic labs and hospital departments in Paris Road, Cantt, DHA, Kashmir Road, Model Town, Ugoki Road and surrounding areas. Requests begin with a conversation about the machine, the fault and how the system is used day to day.',
          'For portable systems, tell us whether the fault appears only when the machine is moved or when running on battery. Movement-related faults often point to a cable, connector or internal connection issue that needs a proper assessment.',
        ],
      },
      {
        heading: 'Problems we help resolve',
        bullets: [
          'Portable systems that cut out or fail to start',
          'Probe image dropouts, artifacts or failed recognition',
          'Cracked probe housings, lens wear or damaged cables',
          'Display, keyboard and trackball faults',
          'Power adapter and charging problems',
          'DICOM, storage and printing issues',
          'Preventive maintenance for portable and cart-based systems',
        ],
      },
      {
        heading: 'Portable ultrasound care',
        paragraphs: [
          'Portable machines are convenient but their cables, connectors, batteries and protective housings take more handling wear. Use the carry handle rather than the probe cables, coil cables loosely, store probes separately in a case and keep liquids away from connectors.',
          'If a probe housing is cracked or wiring is exposed, stop using it and arrange an assessment. Continuing to scan with a damaged probe risks further damage and is not appropriate for patient use.',
        ],
      },
      {
        heading: 'Repair coordination from Sialkot',
        paragraphs: [
          'Once we understand the fault, we explain whether a local check, a part or a workshop repair is the practical route. Photos of the label, display and connector help us check compatibility before any part is ordered. We share packing and transport guidance if equipment needs to come to the workshop.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you support ultrasound repairs in Sialkot?',
        answer:
          'Yes. Sialkot clinics contact us for machine and probe fault review, parts guidance and repair coordination, with transport or visit options discussed case by case.',
      },
      {
        question: 'Can you repair a portable ultrasound machine from Sialkot?',
        answer:
          'We review portable system faults including power, battery, connector and probe issues. Share the model, symptoms and when the fault appears so we can advise next steps.',
      },
      {
        question: 'What should I do if a probe housing is cracked?',
        answer:
          'Stop using the probe and arrange an assessment. Do not apply tape as a permanent fix or continue scanning with exposed wiring or a damaged lens.',
      },
      {
        question: 'Do you help source probes and parts in Sialkot?',
        answer:
          'Yes, subject to system model and availability. Send the machine model, probe connector details and the clinical application so we can check compatible options.',
      },
    ],
    related: [
      { label: 'Ultrasound machine repair', href: '/ultrasound-machine-repair-pakistan' },
      { label: 'Ultrasound probe repair', href: '/ultrasound-probe-repair-pakistan' },
      { label: 'Ultrasound repair in Gujranwala', href: '/ultrasound-repair-gujranwala' },
      { label: 'Probe care guide', href: '/guides/ultrasound-probe-care-and-repair' },
      { label: 'Contact our team', href: '/contact' },
    ],
  },
  {
    path: '/ultrasound-repair-hyderabad',
    kind: 'service',
    metaTitle: 'Ultrasound Repair in Hyderabad | WTS',
    description:
      'Ultrasound machine and probe repair support for Hyderabad clinics and diagnostic centres. Fault review, coastal probe care, parts guidance and maintenance.',
    eyebrow: 'HYDERABAD ULTRASOUND SUPPORT',
    h1: 'Ultrasound repair in Hyderabad',
    areaServed: 'Hyderabad',
    intro:
      'Hyderabad clinics and diagnostic centres work in a warm, humid climate that can be hard on probe cables, connectors and housings. Wellness Technical Solutions supports Hyderabad practices with structured fault review, probe care advice, parts guidance and repair coordination.',
    image: '/probe.webp',
    imageAlt: 'Ultrasound probe and machine support for Hyderabad clinics',
    sections: [
      {
        heading: 'Supporting Hyderabad healthcare providers',
        paragraphs: [
          'We work with clinics, maternity centres and diagnostic labs in Latifabad, Qasimabad, Hyderabad City, Auto Bhan Road, Jamshoro Road and surrounding areas. We also support practices that run clinics in both Hyderabad and Karachi and want a consistent approach to maintenance.',
          'Start with the system model, probe details and a description of the fault. Photos of the display, probe label and connector are particularly useful for image-related problems.',
        ],
      },
      {
        heading: 'Humidity and probe reliability',
        paragraphs: [
          'Moisture and frequent cleaning can shorten the life of probe strain reliefs and connectors. Dry connectors before fitting them, inspect cables for cracks and avoid storing probes in damp cases or leaving them on the scanner where they can be knocked.',
          'Use cleaning products approved for the probe housing and follow the manufacturer’s guidance on immersion. If a probe has a cracked housing or exposed wiring, remove it from service and arrange an assessment.',
        ],
      },
      {
        heading: 'Faults we review for Hyderabad clinics',
        bullets: [
          'Probe dropouts, black bands and image artifacts',
          'Intermittent probe recognition when the cable moves',
          'Machines that fail to power on or restart during scanning',
          'Blank, dim or flickering displays',
          'Keyboard, trackball and touchscreen problems',
          'DICOM, storage and printer connection issues',
        ],
      },
      {
        heading: 'Repair and transport from Hyderabad',
        paragraphs: [
          'We discuss whether the symptom is likely to be in the probe, cable, connector or system before recommending transport. If a workshop repair is needed, we explain safe packing and the expected timeline. If a replacement probe is the better economic option, we help check compatible choices instead of forcing a repair.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you support clinics in Hyderabad?',
        answer:
          'Yes. Hyderabad clinics contact us for machine and probe fault review, parts guidance and repair coordination. We explain the practical route after the first review.',
      },
      {
        question: 'How can clinics in Hyderabad protect probes from humidity?',
        answer:
          'Dry connectors before use, inspect cables and strain reliefs regularly, store probes in a well-ventilated case and avoid leaving probes on the scanner where they can be damaged.',
      },
      {
        question: 'Can you repair an ultrasound probe from Hyderabad?',
        answer:
          'Many probe faults can be assessed. Send the probe and system models plus photos of the label, connector and damage so we can advise on repair or replacement.',
      },
      {
        question: 'Do you supply replacement probes for Hyderabad systems?',
        answer:
          'We help source compatible probes subject to system model, connector and availability. Share the machine model and clinical application to check suitable options.',
      },
    ],
    related: [
      { label: 'Ultrasound probe repair', href: '/ultrasound-probe-repair-pakistan' },
      { label: 'Ultrasound machine repair', href: '/ultrasound-machine-repair-pakistan' },
      { label: 'Ultrasound repair in Karachi', href: '/ultrasound-repair-karachi' },
      { label: 'Probe care guide', href: '/guides/ultrasound-probe-care-and-repair' },
      { label: 'Contact our team', href: '/contact' },
    ],
  },
  {
    path: '/ultrasound-repair-quetta',
    kind: 'service',
    metaTitle: 'Ultrasound Repair in Quetta | WTS',
    description:
      'Ultrasound machine and probe repair support for Quetta clinics and hospitals. Remote fault review, parts guidance, careful transport and maintenance planning.',
    eyebrow: 'QUETTA ULTRASOUND SUPPORT',
    h1: 'Ultrasound repair in Quetta',
    areaServed: 'Quetta',
    intro:
      'For clinics and hospitals in Quetta, sending ultrasound equipment for repair is a significant journey, so getting the first assessment right matters. Wellness Technical Solutions supports Quetta healthcare providers with detailed remote fault review, parts compatibility checks and careful, planned repair coordination.',
    image: '/hero-3.webp',
    imageAlt: 'Ultrasound equipment repair planning for Quetta hospitals and clinics',
    sections: [
      {
        heading: 'Remote review for Quetta clinics',
        paragraphs: [
          'We work with clinics, hospitals and diagnostic centres in Jinnah Town, Satellite Town, Brewery Road, Sariab Road, Airport Road and surrounding areas. Because equipment often has to travel, we start by gathering enough detail to make a useful diagnosis before anything is dispatched.',
          'Send the machine make, model and serial number, the probe models and a precise description of the fault. A short video of the screen and a photo of the probe connector can reveal a lot about whether the issue is in the system, probe or cable.',
        ],
      },
      {
        heading: 'Faults we help Quetta providers assess',
        bullets: [
          'Systems that do not start, restart or show boot errors',
          'Probe recognition failures and intermittent image loss',
          'Artifacts, dropouts or weak image quality',
          'Display, monitor and touchscreen faults',
          'Control panel and trackball issues',
          'Power and cable connection problems',
          'DICOM, storage and printing faults',
        ],
      },
      {
        heading: 'Planning transport from Quetta',
        paragraphs: [
          'If a workshop repair is needed, we agree the diagnostic route and likely scope before dispatch. Pack the system in its original crate or a padded case where possible, remove and protect probes separately, secure cables and include a written note describing the fault and your contact details.',
          'Parts availability and timing can vary for older or less common models. We check compatibility and availability early so your team can plan around the downtime rather than being surprised by it.',
        ],
      },
      {
        heading: 'Dust, power and preventive care',
        paragraphs: [
          'Quetta’s dusty, dry climate and voltage fluctuations make ventilation checks and stable power important. Keep vents and filters clean, use appropriate surge protection and avoid switching the machine on and off repeatedly. A planned maintenance check can catch worn cables and cooling issues before they lead to a long-distance repair.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you support ultrasound repairs for Quetta clinics?',
        answer:
          'Yes. We provide remote fault review, parts guidance and repair coordination for Quetta clinics and hospitals, with transport planned carefully when workshop work is needed.',
      },
      {
        question: 'How do we send equipment from Quetta to Rawalpindi?',
        answer:
          'After reviewing the fault, we explain packing and transport options. Use a padded crate, remove and protect probes, secure cables and include a written fault note.',
      },
      {
        question: 'Can a probe fault be assessed before shipping from Quetta?',
        answer:
          'Often yes. Photos of the probe label, connector and cable, plus a description of the image problem and whether another probe works, help us assess the likely cause first.',
      },
      {
        question: 'Do you help source parts for older ultrasound systems?',
        answer:
          'We check part number and system compatibility first and advise honestly if a part is unavailable or a repair is unlikely to be economical.',
      },
    ],
    related: [
      { label: 'Ultrasound machine repair', href: '/ultrasound-machine-repair-pakistan' },
      { label: 'Ultrasound probe repair', href: '/ultrasound-probe-repair-pakistan' },
      { label: 'Ultrasound maintenance', href: '/ultrasound-machine-maintenance-pakistan' },
      { label: 'Ultrasound repair in Karachi', href: '/ultrasound-repair-karachi' },
      { label: 'Contact our team', href: '/contact' },
    ],
  },
  {
    path: '/ultrasound-repair-abbottabad',
    kind: 'service',
    metaTitle: 'Ultrasound Repair in Abbottabad | WTS',
    description:
      'Ultrasound machine and probe repair support for Abbottabad clinics and hospitals. Fault review, portable system care, parts guidance and maintenance planning.',
    eyebrow: 'ABBOTTABAD ULTRASOUND SUPPORT',
    h1: 'Ultrasound repair in Abbottabad',
    areaServed: 'Abbottabad',
    intro:
      'Clinics and hospitals in Abbottabad serve patients across the Hazara region, often with portable ultrasound systems that move between rooms and facilities. Wellness Technical Solutions supports Abbottabad practices with fault review, probe care guidance, parts checks and repair coordination.',
    image: '/hero-2.webp',
    imageAlt: 'Ultrasound machine repair support for Abbottabad clinics and hospitals',
    sections: [
      {
        heading: 'Support for Abbottabad and the Hazara region',
        paragraphs: [
          'We work with clinics, diagnostic centres and hospital departments in Mandian, Supply Bazaar, Jadoon Plaza area, Murree Road, Kakul Road and nearby areas including Havelian. Abbottabad’s hill climate and travel routes make careful planning useful, especially for portable systems that are carried between sites.',
          'Tell us the machine model, the probe model if applicable, and how the fault behaves. If the problem only appears when the system is moved or after a power cut, mention that because it points to specific areas to check.',
        ],
      },
      {
        heading: 'Faults we help with',
        bullets: [
          'Portable systems that fail to power on or cut out',
          'Battery and charging problems',
          'Probe recognition failures and image artifacts',
          'Damaged probe cables and connectors after repeated handling',
          'Display, keyboard and touchscreen faults',
          'Power-related resets and unstable operation',
          'Preventive maintenance checks before busy periods',
        ],
      },
      {
        heading: 'Power stability and moisture care',
        paragraphs: [
          'Voltage fluctuations and surges can stress ultrasound power supplies. Use a suitable stabiliser or surge protection where power quality is inconsistent, and avoid plugging the system into overloaded sockets. In humid or rainy months, check that the machine has warmed to room temperature before switching it on if it has been transported cold.',
          'Inspect probes and cables regularly for cracks, bent pins or worn strain reliefs. Store probes in a protective case and keep connectors clean and dry.',
        ],
      },
      {
        heading: 'Repair coordination from Abbottabad',
        paragraphs: [
          'After a remote review, we explain whether the fault is likely to be a probe, cable, battery, power or system issue. We share packing guidance if the equipment needs to travel to our Rawalpindi workshop and confirm parts compatibility before work begins. On-site visit options can also be discussed case by case.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you support ultrasound repairs in Abbottabad?',
        answer:
          'Yes. Abbottabad clinics and hospitals contact us for fault review, parts guidance and repair coordination. Visit or workshop options are discussed once we understand the fault.',
      },
      {
        question: 'Can you repair portable ultrasound machines used in hilly areas?',
        answer:
          'Yes, we review portable machine faults including power, battery, cable and probe issues. Share how the system is carried and when the fault appears.',
      },
      {
        question: 'Why does my ultrasound machine reset after a power fluctuation?',
        answer:
          'Power instability, a weak power supply or an internal supply fault can cause resets. Use suitable protection and arrange an assessment if resets continue.',
      },
      {
        question: 'How do I send an ultrasound probe from Abbottabad for assessment?',
        answer:
          'Pack it in a padded case with the connector protected, include photos and a note describing the fault, and contact us first so we can confirm the assessment route.',
      },
    ],
    related: [
      { label: 'Ultrasound machine repair', href: '/ultrasound-machine-repair-pakistan' },
      { label: 'Ultrasound probe repair', href: '/ultrasound-probe-repair-pakistan' },
      { label: 'Ultrasound repair in Islamabad', href: '/ultrasound-repair-islamabad' },
      { label: 'Ultrasound maintenance', href: '/ultrasound-machine-maintenance-pakistan' },
      { label: 'Contact our team', href: '/contact' },
    ],
  },
  {
    path: '/sell-used-ultrasound-machine-pakistan',
    kind: 'service',
    metaTitle: 'Sell Your Used or Broken Ultrasound Machine | WTS Pakistan',
    description:
      'We buy used, old and non-working ultrasound machines, probes and spare parts across Pakistan. Send details for assessment, collection and refurbishment.',
    eyebrow: 'BUY-BACK & REFURBISHMENT',
    h1: 'Sell your used or broken ultrasound equipment',
    intro:
      'Wellness Technical Solutions buys used, old and non-working ultrasound machines, probes, boards and spare parts from clinics, hospitals and diagnostic centres across Pakistan. We assess what can be refurbished, what is useful for parts and what is the practical next step, so equipment does not sit unused in a store room.',
    image: '/machines.webp',
    imageAlt: 'Used and non-working ultrasound equipment being assessed',
    sections: [
      {
        heading: 'What we buy',
        paragraphs: [
          'We consider complete ultrasound systems as well as individual components. Working equipment, partly working systems and non-working units can all be useful, depending on the model, condition and available parts. Tell us what you have and we will explain whether it is a fit.',
        ],
        bullets: [
          'Cart-based and portable ultrasound machines',
          'Convex, linear, phased-array and endocavitary probes',
          'Probes with cable damage or image faults',
          'Boards, power supplies, monitors and control panels',
          'Spare parts, connectors and accessories',
          'Complete systems being replaced or retired',
        ],
      },
      {
        heading: 'How the assessment works',
        paragraphs: [
          'Start with the make, model and a description of the condition. Photos of the machine, the probe labels, the display and any damage help a lot. If the system powers on, tell us what it does and what it does not do. If it does not power on, say so clearly — a non-working unit can still be assessed for parts value.',
          'We review the details and explain whether we can make an offer, what information is still needed, and how collection or delivery would work. Nothing is committed until both sides agree.',
        ],
      },
      {
        heading: 'Refurbishment and reuse',
        paragraphs: [
          'Where a system can be repaired economically, we refurbish and test it before offering it to clinics looking for used equipment. Where a full repair is not practical, usable probes, boards and parts can help keep other machines running. That is better for budgets and reduces unnecessary electronic waste.',
        ],
      },
      {
        heading: 'What to send with your enquiry',
        bullets: [
          'Machine make, model and serial number',
          'Probe models and quantities, if included',
          'Whether the equipment powers on and produces an image',
          'A description of any fault or damage',
          'Photos of the machine, probe labels, display and connectors',
          'Your city and whether the equipment can be collected',
        ],
      },
      {
        heading: 'Trade-in and upgrade options',
        paragraphs: [
          'If you are replacing a system, ask about a trade-in. Depending on the equipment and what you need next, a trade-in can offset part of the cost of another machine, probe or accessory. Tell us what you have and what you are looking for, and we can discuss the options.',
        ],
      },
      {
        heading: 'Before you hand over equipment',
        paragraphs: [
          'Back up and remove patient data where the system allows it. Remove and pack probes carefully, keep cables and accessories together, and note any faults. If the equipment is in use, tell us when it can be released so a collection or delivery can be planned without disrupting your clinic.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do you buy broken ultrasound machines?',
        answer:
          'Yes. We consider non-working and partly working systems as well as working equipment. Send the model, fault details and photos so we can assess what is practical.',
      },
      {
        question: 'Do you buy used ultrasound probes?',
        answer:
          'Yes, depending on the probe model and condition. Working probes and probes with cable or image faults can both be considered for repair, refurbishment or parts.',
      },
      {
        question: 'How is the price decided?',
        answer:
          'The offer depends on the model, condition, included probes, part value and current demand. We explain the basis rather than giving a single figure without seeing the details.',
      },
      {
        question: 'Do you collect equipment from my clinic?',
        answer:
          'Collection or delivery can be arranged case by case, depending on the equipment, location and schedule. Tell us your city when you enquire.',
      },
      {
        question: 'Can I trade in old equipment against another machine?',
        answer:
          'A trade-in can be discussed against another machine, probe or accessory. Share what you have and what you need so we can explain the options.',
      },
    ],
    related: [
      { label: 'Browse ultrasound machines', href: '/products/category/machines' },
      { label: 'Used machine buying guide', href: '/guides/used-ultrasound-machine-buying-pakistan' },
      { label: 'Ultrasound machine repair', href: '/ultrasound-machine-repair-pakistan' },
      { label: 'Contact our team', href: '/contact' },
    ],
  },
]

export const guidePages: SeoContentPage[] = [
  {
    path: '/guides/ultrasound-machine-buying-guide-pakistan',
    kind: 'guide',
    metaTitle: 'Ultrasound Machine Buying Guide for Pakistan | WTS',
    description:
      'A practical ultrasound machine buying guide for clinics in Pakistan: clinical needs, probes, portability, image quality, support and total cost of ownership.',
    eyebrow: 'BUYING GUIDE',
    h1: 'How to choose an ultrasound machine in Pakistan',
    intro:
      'Buying an ultrasound machine is a clinical decision as much as a financial one. The right system depends on the examinations you perform, the people who use it and the support available after installation. This guide gives you a practical framework for comparing options.',
    image: '/hero-2.webp',
    imageAlt: 'Ultrasound system being reviewed for a clinic',
    sections: [
      {
        heading: 'Start with the clinical need',
        paragraphs: [
          'List the examinations you expect to perform most often: obstetrics, gynaecology, general abdominal, vascular, musculoskeletal, cardiac or point-of-care. Then consider patient volume and whether the system will stay in one room or move between departments.',
          'A system that is excellent for one application may be a poor fit for another. Matching the machine and probes to your actual case mix is more important than buying the highest specification available.',
        ],
      },
      {
        heading: 'Choose the probes around your workload',
        bullets: [
          'A convex probe is commonly used for abdominal and obstetric imaging',
          'A linear probe is useful for vascular, musculoskeletal and superficial structures',
          'Specialty probes may be needed for cardiac or other focused applications',
          'Check that the system supports the probes you need and that they are included in the quote',
          'Consider how many probe ports you need for your workflow',
        ],
      },
      {
        heading: 'Portable or cart-based?',
        paragraphs: [
          'Portable systems are easier to move between rooms, clinics or bedside settings. Cart-based systems usually offer a larger display, more probe ports and a more comfortable workstation for long scanning sessions.',
          'Think about room size, power availability, storage, transport and who will move the equipment. A portable system that is awkward to carry may not deliver the flexibility you expected.',
        ],
      },
      {
        heading: 'Image quality and features',
        paragraphs: [
          'Ask for a demonstration using the applications you perform most often, not only a vendor-selected image. Look at resolution, penetration, colour Doppler performance and how the controls feel during a realistic scan.',
          'Features such as elastography, advanced cardiac tools or automated measurements can be valuable, but only if your team will use them. Avoid paying for capability that does not match your clinical service.',
        ],
      },
      {
        heading: 'Support, parts and total cost of ownership',
        paragraphs: [
          'A machine is a long-term investment. Ask how service is arranged, how quickly parts can be sourced, what warranty covers and whether training is included. Probe replacement and repair costs can be significant over the life of the system.',
          'Compare the total cost of ownership rather than the purchase price alone: installation, training, probes, maintenance, consumables, software and expected downtime.',
        ],
      },
      {
        heading: 'Questions to ask before you decide',
        bullets: [
          'Which probes are included, and what do additional probes cost?',
          'What warranty and service response are included?',
          'Can the system be demonstrated with our clinical cases?',
          'Are installation, training and follow-up included?',
          'How are spare parts and probe repairs handled?',
          'What power, space and environmental requirements apply?',
          'Can the system be upgraded or connected to our workflow?',
        ],
      },
      {
        heading: 'A practical next step',
        paragraphs: [
          'Write down your clinical needs, probe requirements and budget range before you compare quotes. If you would like help reviewing options, share those details with our team and we will discuss suitable systems and current availability.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What should I look for in a first ultrasound machine?',
        answer:
          'Focus on your most common examinations, the probes you need, ease of use, image quality for those applications and the support available after purchase.',
      },
      {
        question: 'Is a portable ultrasound machine suitable for a clinic?',
        answer:
          'Portable systems can work well for small clinics, bedside use and shared rooms. Check probe options, display size, battery life and whether the system is comfortable for your scanning volume.',
      },
      {
        question: 'How many probes do I need?',
        answer:
          'It depends on your case mix. Many general clinics start with a convex probe and add a linear or specialty probe as their services grow.',
      },
    ],
    related: [
      { label: 'Ultrasound machine price guide', href: '/ultrasound-machine-price-pakistan' },
      { label: 'Browse ultrasound machines', href: '/products/category/machines' },
      { label: 'Ultrasound maintenance', href: '/ultrasound-machine-maintenance-pakistan' },
      { label: 'Contact our team', href: '/contact' },
    ],
  },
  {
    path: '/guides/common-ultrasound-machine-problems',
    kind: 'guide',
    metaTitle: 'Common Ultrasound Machine Problems & Fixes | WTS',
    description:
      'Common ultrasound machine problems explained: no power, blank screen, poor image quality, probe errors and connectivity faults. Know when to call a technician.',
    eyebrow: 'TROUBLESHOOTING GUIDE',
    h1: 'Common ultrasound machine problems',
    intro:
      'Some ultrasound faults can be checked safely by your team. Others need a technician and test equipment. This guide explains common symptoms, the checks that are reasonable to make and when to stop and ask for help.',
    image: '/hero-3.webp',
    imageAlt: 'Technician checking ultrasound equipment',
    sections: [
      {
        heading: 'Safety first',
        paragraphs: [
          'Do not open the machine, remove covers or probe inside a power supply. Ultrasound systems contain stored energy and delicate electronics. If you see smoke, smell burning, notice exposed wiring or have a probe with a cracked housing, stop using the equipment and arrange an assessment.',
        ],
      },
      {
        heading: 'The machine does not power on',
        bullets: [
          'Check the power cable, plug and outlet',
          'Confirm the outlet works with another device',
          'Check any power switch or breaker on the system',
          'If the system still does not start, stop and contact a technician',
        ],
      },
      {
        heading: 'The screen is blank or flickering',
        paragraphs: [
          'A blank display can come from the monitor, the display cable, the system or a power problem. If the system starts but the screen stays dark, note whether any lights, fans or sounds indicate that the machine is on. Do not repeatedly power cycle the system.',
        ],
      },
      {
        heading: 'Image quality has dropped',
        bullets: [
          'Try a different compatible probe to see whether the fault follows the probe',
          'Check the probe face, cable and connector for visible damage',
          'Confirm the correct preset and probe are selected',
          'Check that the probe is properly connected',
          'If the problem continues, arrange a probe or system assessment',
        ],
      },
      {
        heading: 'Probe errors and recognition problems',
        paragraphs: [
          'A probe that is intermittently recognised often points to a connector, cable or probe fault. Inspect the connector for bent pins or debris, and try another compatible probe if you have one. Do not force a connector or use a damaged probe on a patient.',
        ],
      },
      {
        heading: 'Overheating, noise or unexpected shutdowns',
        paragraphs: [
          'Check that vents and fans are not blocked by dust or nearby objects. Keep the machine in a ventilated area and avoid placing it against a wall. If the fan is noisy, the system feels unusually hot or it shuts down repeatedly, stop using it and arrange a service check.',
        ],
      },
      {
        heading: 'Controls and connectivity',
        bullets: [
          'A keyboard, trackball or touchscreen fault may be a hardware or software issue',
          'Check cables and connections before assuming a network fault',
          'For DICOM or storage problems, note the exact error message',
          'Avoid changing network settings without a record of the original configuration',
        ],
      },
      {
        heading: 'When to call a technician',
        paragraphs: [
          'Call for help if the fault is intermittent, affects patient images, involves power or overheating, or returns after basic checks. Share the machine model, the exact symptoms and any error code. A clear description often shortens the diagnosis.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why is my ultrasound image suddenly poor?',
        answer:
          'Common causes include a probe fault, a damaged cable, incorrect settings or a system issue. Trying another compatible probe is a useful first check.',
      },
      {
        question: 'Can I keep using an ultrasound machine that overheats?',
        answer:
          'No. Repeated overheating or shutdowns can indicate a cooling or power fault. Stop using the system and arrange a service check.',
      },
      {
        question: 'What information helps a technician diagnose the fault?',
        answer:
          'The machine model, error messages, when the fault started, whether it affects all probes and photos or video of the symptoms are all useful.',
      },
    ],
    related: [
      { label: 'Ultrasound machine repair', href: '/ultrasound-machine-repair-pakistan' },
      { label: 'Ultrasound probe repair', href: '/ultrasound-probe-repair-pakistan' },
      { label: 'Maintenance checklist', href: '/guides/ultrasound-machine-maintenance-checklist' },
      { label: 'Contact our team', href: '/contact' },
    ],
  },
  {
    path: '/guides/ultrasound-probe-care-and-repair',
    kind: 'guide',
    metaTitle: 'Ultrasound Probe Care & Repair Guide | WTS',
    description:
      'Protect ultrasound probes with correct handling, cleaning, inspection and storage. Learn the signs of probe damage and when repair or replacement makes sense.',
    eyebrow: 'PROBE CARE GUIDE',
    h1: 'Ultrasound probe care and repair',
    intro:
      'Ultrasound probes are expensive, delicate and handled constantly. Most probe damage is preventable. This guide covers the habits that protect image quality and the signs that a probe needs professional attention.',
    image: '/probe.webp',
    imageAlt: 'Ultrasound probe and cable care',
    sections: [
      {
        heading: 'Why probes fail',
        paragraphs: [
          'Probes fail from cable strain, drops, impact, incorrect cleaning, connector damage and normal wear. The lens and housing protect sensitive elements, so even a small crack can allow gel or cleaning fluid to reach the interior.',
        ],
      },
      {
        heading: 'Handle the cable, not the probe',
        bullets: [
          'Support the cable with your free hand when moving the probe',
          'Avoid pulling the probe by its cable',
          'Do not wrap the cable tightly around the probe',
          'Keep the cable away from sharp edges, wheels and chair legs',
          'Use the strain relief rather than bending the cable at the connector',
        ],
      },
      {
        heading: 'Clean with the right product',
        paragraphs: [
          'Use cleaning products approved for the probe housing and lens. Follow the manufacturer’s instructions for contact time and method. Do not use abrasive materials, sharp tools or incompatible chemicals. Check whether the probe is rated for immersion before placing it in any liquid.',
        ],
      },
      {
        heading: 'Inspect before every use',
        bullets: [
          'Check the lens for cracks, lifting or discoloration',
          'Inspect the housing for splits or missing parts',
          'Look along the cable for cuts, bulges or exposed wire',
          'Check the connector for bent pins or debris',
          'Take the probe out of service if you find damage',
        ],
      },
      {
        heading: 'Store probes safely',
        paragraphs: [
          'Use a dedicated probe holder or protective case. Keep probes away from heavy equipment, direct sunlight and extreme temperatures. Allow cables to hang or coil loosely rather than bending them sharply.',
        ],
      },
      {
        heading: 'Repair or replace?',
        paragraphs: [
          'Repair can make sense when the fault is limited, the probe is compatible with your system and the cost is reasonable compared with replacement. Replacement may be the better choice when the housing, lens and elements are extensively damaged or the probe is no longer supported.',
          'Ask for an assessment before buying a replacement. A probe that is not recognised may have a connector or cable fault rather than a failed array.',
        ],
      },
      {
        heading: 'When to ask for help',
        paragraphs: [
          'Contact a technician if you see image dropouts, black bands, intermittent recognition, cable damage, a cracked lens or a connector fault. Do not continue scanning with a damaged probe.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How often should an ultrasound probe be inspected?',
        answer:
          'Inspect the probe before each use and carry out a more detailed check as part of your routine maintenance schedule.',
      },
      {
        question: 'Can I use alcohol to clean an ultrasound probe?',
        answer:
          'Only use cleaning products approved for the specific probe. Some housings and lenses are damaged by incompatible chemicals, so check the manufacturer’s guidance first.',
      },
      {
        question: 'What causes black lines on an ultrasound image?',
        answer:
          'Black lines or dropouts can indicate damaged elements, a cable fault or a connector problem. Try another compatible probe and arrange an assessment.',
      },
    ],
    related: [
      { label: 'Ultrasound probe repair', href: '/ultrasound-probe-repair-pakistan' },
      { label: 'Ultrasound machine repair', href: '/ultrasound-machine-repair-pakistan' },
      { label: 'Maintenance checklist', href: '/guides/ultrasound-machine-maintenance-checklist' },
      { label: 'Contact our team', href: '/contact' },
    ],
  },
  {
    path: '/guides/ultrasound-machine-maintenance-checklist',
    kind: 'guide',
    metaTitle: 'Ultrasound Machine Maintenance Checklist | WTS',
    description:
      'A practical daily, weekly, monthly and annual ultrasound machine maintenance checklist for clinics in Pakistan, covering probes, cables, cooling and records.',
    eyebrow: 'MAINTENANCE CHECKLIST',
    h1: 'Ultrasound machine maintenance checklist',
    intro:
      'A consistent maintenance routine protects image quality, reduces unexpected downtime and gives you a record of the equipment’s condition. Use this checklist as a starting point and adapt it to your machine and clinical environment.',
    image: '/machines.webp',
    imageAlt: 'Ultrasound machine maintenance checklist in a clinic',
    sections: [
      {
        heading: 'Daily checks',
        bullets: [
          'Inspect probes, cables and connectors before use',
          'Clean probes with approved products after scanning',
          'Check that vents and fans are not blocked',
          'Look for warning messages during startup',
          'Keep liquids away from controls and connectors',
          'Report unusual noises, heat or intermittent faults',
        ],
      },
      {
        heading: 'Weekly checks',
        bullets: [
          'Inspect cables along their full length for cuts or strain',
          'Check probe holders and storage areas',
          'Clean the display and control panel with approved products',
          'Confirm that storage and connectivity are working',
          'Review any fault notes from the week',
        ],
      },
      {
        heading: 'Monthly checks',
        bullets: [
          'Review image quality on a consistent phantom or test setting where available',
          'Check probe recognition on each port',
          'Inspect power cables and plugs',
          'Check that the system is not overheating',
          'Review consumables and probe care supplies',
          'Update the service log',
        ],
      },
      {
        heading: 'Annual or scheduled service',
        paragraphs: [
          'A scheduled service can include a deeper inspection of the system, probes, cooling, power, controls and image performance. The right interval depends on usage, environment and manufacturer guidance. High-use or mobile systems may need more frequent checks.',
        ],
      },
      {
        heading: 'Keep a simple service record',
        bullets: [
          'Machine model and serial number',
          'Date and description of each fault',
          'What was checked or replaced',
          'Probe models used with the system',
          'Service provider and contact details',
          'Next planned maintenance date',
        ],
      },
      {
        heading: 'Environment matters',
        paragraphs: [
          'Keep the machine in a clean, ventilated area away from direct sunlight and heat sources. Use stable power and appropriate surge protection. Avoid moving the system by its cables or probes, and give it enough space for airflow.',
        ],
      },
      {
        heading: 'When to move from checklist to service call',
        paragraphs: [
          'If a check reveals a damaged probe, exposed wiring, repeated overheating, a blank display or an intermittent fault, stop using the equipment and arrange an assessment. A small fault caught early is often easier to manage than a failure during a busy clinic day.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How often should ultrasound maintenance be done?',
        answer:
          'Daily and weekly checks can be done by your team. A deeper service interval depends on usage, environment and manufacturer guidance; many busy clinics plan at least an annual check.',
      },
      {
        question: 'Can clinic staff clean an ultrasound machine?',
        answer:
          'Staff can follow approved cleaning guidance for probes and surfaces. Internal repairs and power supply work should be left to a qualified technician.',
      },
      {
        question: 'What should be recorded in a service log?',
        answer:
          'Record the machine model, serial number, fault dates, checks performed, parts replaced and the next planned maintenance date.',
      },
    ],
    related: [
      { label: 'Ultrasound maintenance', href: '/ultrasound-machine-maintenance-pakistan' },
      { label: 'Ultrasound machine repair', href: '/ultrasound-machine-repair-pakistan' },
      { label: 'Probe care guide', href: '/guides/ultrasound-probe-care-and-repair' },
      { label: 'Contact our team', href: '/contact' },
    ],
  },
  {
    path: '/guides/used-ultrasound-machine-buying-pakistan',
    kind: 'guide',
    metaTitle: 'Used Ultrasound Machine Buying Guide Pakistan | WTS',
    description:
      'How to evaluate a used ultrasound machine in Pakistan: condition checks, probe testing, service history, parts availability and the real total cost.',
    eyebrow: 'BUYING GUIDE',
    h1: 'Buying a used ultrasound machine in Pakistan',
    intro:
      'A used ultrasound system can deliver strong clinical value at a fraction of the cost of new equipment, but only if the machine, probes and support are checked properly. This guide explains what to inspect, what to ask the seller and how to judge whether a used system is genuinely good value.',
    image: '/machines.webp',
    imageAlt: 'Used ultrasound machine being evaluated before purchase',
    sections: [
      {
        heading: 'Why clinics consider used ultrasound equipment',
        paragraphs: [
          'Budget is the obvious reason, but not the only one. A well-maintained premium system from a previous generation can offer image quality and features that a new entry-level machine cannot match at the same price. For clinics adding a second room, a used cart-based system can also be a practical way to expand capacity without a large capital outlay.',
          'The trade-off is that condition, probe health and parts availability vary enormously between listings. A low price is only useful if the system can be serviced and the probes work correctly.',
        ],
      },
      {
        heading: 'Check the machine before you discuss price',
        bullets: [
          'Power the system on from cold and let it run for at least 20–30 minutes',
          'Test every probe port, not just the one the seller demonstrates',
          'Check the monitor for dead pixels, flicker, dimming or pressure marks',
          'Test the trackball, touchscreen, keyboard and every control',
          'Confirm the software version and whether updates are still available',
          'Check DICOM, USB, printing and storage functions',
          'Ask for the service history, repair records and any error logs',
        ],
      },
      {
        heading: 'Probes deserve the closest inspection',
        paragraphs: [
          'Probes take the most wear and are often the most expensive part to replace. Test each probe on the system and look for black bands, dropouts, weak areas or artifacts. Flex the cable gently near the strain relief and connector to see whether the image changes. Inspect the lens and housing for cracks, delamination or exposed wiring.',
          'A probe that works intermittently can pass a short demonstration and fail in daily use. If possible, scan a tissue-equivalent phantom or a known test object rather than relying on a live scan alone.',
        ],
      },
      {
        heading: 'Parts, service and software support',
        paragraphs: [
          'Availability differs by brand and generation. Toshiba and Canon, GE, Aloka, Mindray, Samsung and Philips systems each have different part and probe ecosystems. Before buying, ask who can service the model locally, whether common parts are available and whether the probes use a connector that is still supported.',
          'For older systems, a working machine with no part support can become an expensive paperweight. Factor a realistic service and probe-replacement budget into the decision, not just the purchase price.',
        ],
      },
      {
        heading: 'Questions to ask the seller',
        bullets: [
          'Why is the system being sold, and where was it used?',
          'How many probes are included, and do all of them work?',
          'Is there any service history or recent repair invoice?',
          'Has the system been tested on all ports and applications?',
          'Are the software licences and options included?',
          'Can the system be inspected or demonstrated before payment?',
          'What support, warranty or return terms are offered?',
        ],
      },
      {
        heading: 'Red flags to take seriously',
        bullets: [
          'A seller who will not allow a proper demonstration',
          'Probes that are not tested or are described as “untested”',
          'No serial number, service record or software details',
          'A price that is far below the market for the model',
          'Visible liquid damage, corrosion or a cracked housing',
          'Pressure to pay before inspection',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is a used ultrasound machine a good buy in Pakistan?',
        answer:
          'It can be, if the machine and probes are tested and the model has local service and parts support. The purchase price should include a realistic budget for probe checks and maintenance.',
      },
      {
        question: 'How many probes should a used system include?',
        answer:
          'Buy the probes your clinical work needs. A convex probe is essential for abdominal and OB/GYN work, while linear and endocavitary probes support vascular, small-parts and gynaecology examinations.',
      },
      {
        question: 'Can you inspect a used ultrasound machine before I buy it?',
        answer:
          'We can review photos, model details and fault history, and discuss the checks that matter. Where practical, we help arrange an assessment before you commit.',
      },
      {
        question: 'Should I buy a used premium system or a new entry-level one?',
        answer:
          'It depends on your caseload, the probes you need and the support available. A used premium system can offer better imaging, but condition and parts support must be verified first.',
      },
    ],
    related: [
      { label: 'Ultrasound machine price guide', href: '/ultrasound-machine-price-pakistan' },
      { label: 'Browse ultrasound machines', href: '/products/category/machines' },
      { label: 'Ultrasound machine repair', href: '/ultrasound-machine-repair-pakistan' },
      { label: 'Contact our team', href: '/contact' },
    ],
  },
  {
    path: '/guides/ultrasound-probe-repair-cost-pakistan',
    kind: 'guide',
    metaTitle: 'Ultrasound Probe Repair Cost in Pakistan | WTS',
    description:
      'What affects ultrasound probe repair cost in Pakistan: fault type, probe model, parts, and how to judge repair versus replacement before spending.',
    eyebrow: 'PROBE REPAIR GUIDE',
    h1: 'Ultrasound probe repair cost in Pakistan',
    intro:
      'Probe repair pricing is not a single number. The cost depends on the probe type, the fault, the parts required and the value of the probe itself. This guide explains the factors that drive the quote and how to decide whether repair or replacement is the better use of your budget.',
    image: '/probe.webp',
    imageAlt: 'Ultrasound probe assessment before repair',
    sections: [
      {
        heading: 'What determines the cost',
        paragraphs: [
          'A probe is a precision assembly of elements, wiring, a connector and a housing. The repair cost reflects how much of that assembly must be opened, replaced or recalibrated. A damaged cable or connector is usually a different job from failed elements or a delaminated lens.',
        ],
        bullets: [
          'Probe type: convex, linear, phased array and endocavitary probes differ in construction',
          'Fault location: cable, connector, lens, housing or internal elements',
          'Parts: some components are standard, others are model-specific',
          'Brand and generation: older or uncommon probes can be harder to source parts for',
          'Testing and calibration time after the repair',
          'Urgency and transport, if the probe must be shipped',
        ],
      },
      {
        heading: 'Common faults and what they usually involve',
        bullets: [
          'Cable damage or a broken strain relief — often repairable',
          'Bent, dirty or corroded connector pins — may be repairable if the connector is serviceable',
          'Lens cracks or delamination — depends on housing and lens availability',
          'Dead elements, black bands or dropouts — requires element-level assessment',
          'Intermittent faults when the cable moves — often a cable or connector issue',
          'Probe not recognised by the system — could be the probe, connector or system port',
        ],
      },
      {
        heading: 'Repair or replace?',
        paragraphs: [
          'The decision should compare the repair quote with the cost of a compatible replacement and the remaining life of the probe. A high-value premium probe may justify a more involved repair, while an older probe with multiple faults may not. Ask for the likely outcome, not just the price: will the repair restore full image quality, and is there a warranty on the work?',
          'If a probe has a cracked housing or exposed wiring, stop using it immediately. Continuing to scan creates a safety risk and can make the damage worse.',
        ],
      },
      {
        heading: 'How to get an accurate quote',
        bullets: [
          'Photograph the probe label, part number and connector',
          'Photograph any visible damage to the lens, housing or cable',
          'Describe the image problem and when it appears',
          'State the ultrasound system make and model',
          'Say whether another probe works normally on the same system',
          'Send a short video if the fault is intermittent',
        ],
      },
      {
        heading: 'Avoiding a poor repair',
        paragraphs: [
          'A cheap repair that does not restore image quality is expensive in the long run. Ask what testing will be done, whether the probe will be checked on a compatible system, and what happens if the fault returns. A clear process and a realistic explanation are better signs than a suspiciously low price.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does ultrasound probe repair cost in Pakistan?',
        answer:
          'There is no fixed price. The quote depends on the probe model, the fault and the parts required. Send photos and the probe details for a more accurate assessment.',
      },
      {
        question: 'Is it cheaper to repair or replace a probe?',
        answer:
          'It depends on the probe value and the damage. A repairable premium probe can be worth fixing, while an older probe with several faults may be better replaced.',
      },
      {
        question: 'Can a probe with a damaged cable be repaired?',
        answer:
          'Cable and strain-relief damage is often repairable, but the probe must be assessed first. Do not keep using a probe with exposed wiring.',
      },
      {
        question: 'Do you test a probe after repair?',
        answer:
          'Where a compatible system is available, the probe is checked for recognition and image quality. We explain the testing and any warranty terms before work starts.',
      },
    ],
    related: [
      { label: 'Ultrasound probe repair', href: '/ultrasound-probe-repair-pakistan' },
      { label: 'Probe care guide', href: '/guides/ultrasound-probe-care-and-repair' },
      { label: 'Browse ultrasound probes', href: '/products/category/probes' },
      { label: 'Contact our team', href: '/contact' },
    ],
  },
  {
    path: '/guides/toshiba-aplio-probe-compatibility',
    kind: 'guide',
    metaTitle: 'Toshiba Aplio Probe Compatibility Guide | WTS',
    description:
      'How to match Toshiba Aplio and Xario ultrasound probes to the right system and connector before buying a used transducer in Pakistan.',
    eyebrow: 'PROBE COMPATIBILITY',
    h1: 'Toshiba Aplio and Xario probe compatibility',
    intro:
      'Toshiba and Canon ultrasound systems use several probe families and connector designs, and a probe that fits one generation may not work on another. This guide explains how to check compatibility before buying a used probe for an Aplio or Xario system.',
    image: '/probe.webp',
    imageAlt: 'Toshiba ultrasound probe connector and label',
    sections: [
      {
        heading: 'Why compatibility checks matter',
        paragraphs: [
          'Two probes can look similar and still differ in connector, pin configuration, element layout or software support. Connecting the wrong probe can produce a recognition error, a degraded image or no image at all. In the worst case, a mismatched connector can damage the system port.',
          'The safest approach is to match three things: the exact system model, the probe model from its label, and the connector type. A seller’s statement that a probe “works on Toshiba” is not enough.',
        ],
      },
      {
        heading: 'Aplio and Xario families are not interchangeable',
        paragraphs: [
          'The Aplio XG (SSA-790A), Aplio 50 (SSA-700A) and Aplio 500 (TUS-A500) are different generations with different probe options. Xario 100 and Xario 200 also have their own supported probe sets. Some probes are shared across families, but the only reliable answer comes from the model-specific compatibility list.',
          'Used probes are often sold by model number alone. Ask for the probe label photo and the system model you intend to use it with, then confirm the pairing before payment.',
        ],
      },
      {
        heading: 'Read the probe label carefully',
        bullets: [
          'Manufacturer and probe model, for example PVT-375BT or PLU-704ST',
          'Probe type: convex, linear, phased array or endocavitary',
          'Frequency range and centre frequency',
          'Connector style and pin arrangement',
          'Any system-specific suffix or revision code',
          'Physical condition notes such as cracks, dents or cable damage',
        ],
      },
      {
        heading: 'Match the probe to the clinical application',
        paragraphs: [
          'Compatibility is necessary but not sufficient. A probe also needs to suit the work you do. Convex probes cover abdominal and OB/GYN imaging, linear probes suit vascular and small parts, phased arrays support cardiac work, and endocavitary probes are used for transvaginal and transrectal examinations. Buying a compatible probe that does not fit your caseload is still a poor purchase.',
        ],
      },
      {
        heading: 'Common compatibility mistakes',
        bullets: [
          'Assuming all Toshiba probes use the same connector',
          'Buying by probe shape without checking the model number',
          'Ignoring software or option requirements on the system',
          'Skipping a test on the actual system before payment',
          'Buying a probe with a damaged connector because it is cheap',
          'Mixing probes between Aplio and Xario generations without confirmation',
        ],
      },
    ],
    faqs: [
      {
        question: 'How do I know if a Toshiba probe fits my Aplio system?',
        answer:
          'Check the exact system model and the probe model from its label, then confirm the pairing against the model-specific compatibility list. Photos of both labels make this easier.',
      },
      {
        question: 'Are Aplio and Xario probes interchangeable?',
        answer:
          'Some probes are shared, but the families are different generations and not universally interchangeable. Always confirm the specific system and probe pairing.',
      },
      {
        question: 'Can you help match a used probe to my machine?',
        answer:
          'Yes. Send the system make, model, connector details and the probe model you are considering, and we will help check compatibility before you buy.',
      },
      {
        question: 'What should I check on a used probe before buying?',
        answer:
          'Inspect the lens, housing, cable, strain relief and connector, and test the probe on a compatible system for recognition and image quality where possible.',
      },
    ],
    related: [
      { label: 'Browse ultrasound probes', href: '/products/category/probes' },
      { label: 'Ultrasound probe repair', href: '/ultrasound-probe-repair-pakistan' },
      { label: 'Used machine buying guide', href: '/guides/used-ultrasound-machine-buying-pakistan' },
      { label: 'Contact our team', href: '/contact' },
    ],
  },
  {
    path: '/guides/ultrasound-probe-types-guide',
    kind: 'guide',
    metaTitle: 'Ultrasound Probe Types Explained: Convex, Linear & More | WTS',
    description:
      'Understand convex, linear, endocavitary and specialty ultrasound probes, what each is used for, connector care and how to check compatibility in Pakistan.',
    eyebrow: 'PROBE GUIDE',
    h1: 'Ultrasound probe types explained',
    published: '2026-12-17',
    intro:
      'The probe is the part of the ultrasound system that touches the patient and shapes the image. Choosing, using and caring for the right probe affects image quality, patient comfort and how long the equipment lasts. This guide explains the main probe types and what to check before buying or repairing one.',
    image: '/probe.webp',
    imageAlt: 'Different ultrasound probes and transducers used in clinical imaging',
    sections: [
      {
        heading: 'Convex probes',
        paragraphs: [
          'A convex, or curvilinear, probe has a curved array of crystals and produces a wide sector-shaped image. It is commonly used for abdominal imaging and obstetrics and gynaecology, where depth and a broad field of view matter more than very high resolution near the surface.',
          'Convex probes are usually the first general-purpose probe in a clinic. Check the probe face for scratches or delamination, the cable for cracks near the strain relief and the connector for bent pins or debris.',
        ],
      },
      {
        heading: 'Linear probes',
        paragraphs: [
          'Linear probes produce a rectangular image and work at higher frequencies, making them useful for superficial structures, vascular access and examinations, musculoskeletal work and small parts. Depth is more limited than with a convex probe, but detail near the skin surface is often much better.',
          'For clinics performing vascular or guided procedures, a linear probe is often added to the initial purchase. Confirm that the system supports the probe and that the connector matches the system port.',
        ],
      },
      {
        heading: 'Endocavitary and specialty probes',
        paragraphs: [
          'Endocavitary probes have a compact curved tip designed for internal examination and are used in obstetric and gynaecological practice. They need careful cleaning, protective covers and routine inspection of the shaft, tip and cable. Cracked housings or damaged seals should be taken out of service immediately.',
          'Other probe types include phased-array probes for cardiac imaging, microconvex probes for paediatric or neonatal applications, and volume or specialty probes for focused clinical work. These are usually chosen for a specific service rather than as a general-purpose probe.',
        ],
      },
      {
        heading: 'Connectors, ports and compatibility',
        bullets: [
          'Probe models are matched to system families and connector types',
          'Do not force a connector into a port or bend the pins',
          'Check that the system recognises the probe and assigns the correct preset',
          'Keep unused ports covered and connectors clean and dry',
          'A second compatible probe is the quickest way to check whether a fault is in the probe or the machine',
        ],
      },
      {
        heading: 'Repair, replace or add a probe?',
        paragraphs: [
          'If one probe shows black bands, dropouts or intermittent recognition while another works normally, the probe or its cable is the likely cause. Repair can be worthwhile for some faults, but the right answer depends on the probe type, extent of damage, system compatibility and replacement cost.',
          'When adding a probe, start with the clinical applications you perform most often and the system model. Share both with our team and we can help check compatible options and current availability.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the difference between a convex and linear ultrasound probe?',
        answer:
          'A convex probe gives a wide, deeper view for abdominal and obstetric imaging. A linear probe gives a rectangular, higher-detail view for superficial, vascular and musculoskeletal work.',
      },
      {
        question: 'Can I use an endocavitary probe for other examinations?',
        answer:
          'Endocavitary probes are designed for specific applications and must be used and cleaned according to manufacturer guidance. Do not use a probe with a damaged housing or seal.',
      },
      {
        question: 'How do I know a probe is compatible with my machine?',
        answer:
          'Check the system make and model, the probe model from its label and the connector type. Compatibility is specific to the system family, so confirm before purchasing.',
      },
      {
        question: 'Can a probe be repaired?',
        answer:
          'Many probe faults can be assessed for repair, depending on the model and damage. Send photos of the label, connector and any damage so we can advise on repair versus replacement.',
      },
    ],
    related: [
      { label: 'Browse ultrasound probes', href: '/products/category/probes' },
      { label: 'Ultrasound probe repair', href: '/ultrasound-probe-repair-pakistan' },
      { label: 'Probe care and repair guide', href: '/guides/ultrasound-probe-care-and-repair' },
      { label: 'Toshiba Aplio probe compatibility', href: '/guides/toshiba-aplio-probe-compatibility' },
      { label: 'Contact our team', href: '/contact' },
    ],
  },
  {
    path: '/guides/portable-vs-cart-ultrasound-machine',
    kind: 'guide',
    metaTitle: 'Portable vs Cart-Based Ultrasound Machine | WTS',
    description:
      'Compare portable and cart-based ultrasound machines for clinics in Pakistan: image quality, probe options, space, power, transport, maintenance and cost.',
    eyebrow: 'EQUIPMENT COMPARISON',
    h1: 'Portable vs cart-based ultrasound machine',
    published: '2026-12-17',
    intro:
      'One of the first decisions when buying an ultrasound system is whether a portable or cart-based machine fits your practice. Both can produce diagnostic images, but they suit different workflows, rooms and budgets. This guide compares the practical trade-offs for clinics in Pakistan.',
    image: '/machines.webp',
    imageAlt: 'Portable and cart-based ultrasound machines compared for clinic use',
    sections: [
      {
        heading: 'Portable ultrasound machines',
        paragraphs: [
          'Portable systems are smaller, lighter and easier to move between rooms, bedsides, branches or home visits. Many have a laptop-style design with a built-in display and a battery, which helps where power is unreliable or space is tight.',
          'The trade-off is that portable systems often have a smaller display, fewer probe ports and fewer advanced features than a full cart. Keyboards and trackballs are compact, which can feel less comfortable during long scanning sessions. Check battery health, carry handle condition and probe storage.',
        ],
      },
      {
        heading: 'Cart-based ultrasound machines',
        paragraphs: [
          'Cart-based systems sit on a wheeled trolley and usually offer a larger display, a full keyboard and control panel, more probe holders and additional connectivity. They are well suited to busy clinics and hospital departments where the machine stays in one scanning room and is used for many hours a day.',
          'They take up more space and are harder to move up stairs or between buildings. Check that room doors, lifts and floor surfaces allow the cart to move safely, and confirm power requirements and ventilation clearance.',
        ],
      },
      {
        heading: 'Comparing image quality and features',
        bullets: [
          'Ask for a demonstration using your own common examinations',
          'Compare probe options and how many ports you need',
          'Check display size, brightness and viewing angle',
          'Confirm colour Doppler and any specialty applications you will use',
          'Consider storage, DICOM connectivity and report printing',
          'Check warranty, installation, training and probe replacement costs',
        ],
      },
      {
        heading: 'Space, power and maintenance',
        paragraphs: [
          'Measure the room before choosing a cart-based system and plan where the machine will be stored and cleaned. Check power outlets, earthing and surge protection. For portable systems, consider battery replacement costs, charging routines and how the machine will be protected during transport.',
          'In both cases, probe care and cooling matter. Keep vents clear, inspect cables regularly and plan a maintenance check based on how many hours the system runs each day.',
        ],
      },
      {
        heading: 'Which is right for your clinic?',
        paragraphs: [
          'If the system will mostly stay in one room, a cart-based machine often gives a more comfortable long-term workstation. If flexibility between rooms or branches matters more, a portable system can be a better fit. Write down your typical patient volume, room layout and probe needs before comparing quotes.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is a portable ultrasound machine as good as a cart-based machine?',
        answer:
          'Modern portable systems can produce good diagnostic images, but cart-based systems often offer larger displays, more probe ports and more features. Compare using the examinations you perform most often.',
      },
      {
        question: 'Can a portable ultrasound system be used for a busy clinic?',
        answer:
          'It can, provided the display, keyboard, probe options and battery life suit your scanning volume. Try the system for a realistic session before deciding.',
      },
      {
        question: 'What maintenance does a portable ultrasound machine need?',
        answer:
          'Check probes, cables, connectors and housing regularly, follow battery charging guidance, keep vents clean and arrange professional maintenance for recurring faults.',
      },
      {
        question: 'Do you supply both portable and cart-based systems?',
        answer:
          'Availability varies. Share your clinical needs, probe requirements and budget with our team and we will discuss suitable options currently available.',
      },
    ],
    related: [
      { label: 'Ultrasound machine buying guide', href: '/guides/ultrasound-machine-buying-guide-pakistan' },
      { label: 'Ultrasound machine price guide', href: '/ultrasound-machine-price-pakistan' },
      { label: 'Browse ultrasound machines', href: '/products/category/machines' },
      { label: 'Ultrasound maintenance', href: '/ultrasound-machine-maintenance-pakistan' },
      { label: 'Contact our team', href: '/contact' },
    ],
  },
  {
    path: '/guides/refurbished-ultrasound-machine-pakistan',
    kind: 'guide',
    metaTitle: 'Refurbished vs New Ultrasound Machine in Pakistan | WTS',
    description:
      'Refurbished or new ultrasound machine? Compare cost, warranty, probe condition, parts availability, service history and total ownership for clinics in Pakistan.',
    eyebrow: 'REFURBISHED EQUIPMENT GUIDE',
    h1: 'Refurbished vs new ultrasound machine in Pakistan',
    published: '2026-12-17',
    intro:
      'A refurbished ultrasound machine can make advanced imaging more affordable for a clinic, but only if the system, probes and support are properly checked. This guide explains how to compare refurbished and new equipment and what to verify before you commit.',
    image: '/hero-1.webp',
    imageAlt: 'Refurbished and new ultrasound machines evaluated for a clinic purchase',
    sections: [
      {
        heading: 'What refurbished means in practice',
        paragraphs: [
          'Refurbishment can range from basic cleaning and testing to repair or replacement of worn parts. Ask exactly what has been done to the machine and each included probe. A system described as refurbished should be tested for power, boot, image quality, probe recognition and stability during use.',
          'Ask whether the machine is from a known previous owner, whether its service history is available and whether software licences and updates are included. Documentation matters as much as the list of features.',
        ],
      },
      {
        heading: 'Where refurbished offers value',
        bullets: [
          'A higher-tier system at a lower upfront cost than a new entry-level machine',
          'Included probes may cover more applications than a bare new system',
          'Proven models may have wider parts and service knowledge available',
          'A cost-effective second system for a busy clinic or additional room',
          'Useful where a clinic needs to preserve capital for probes, training or maintenance',
        ],
      },
      {
        heading: 'Where new equipment can make more sense',
        paragraphs: [
          'New systems typically come with the latest software, manufacturer warranty and a clear support path. If your work depends on new features, long warranty coverage or specific manufacturer service terms, a new machine may justify the higher price.',
          'Compare the total cost over several years, not just the purchase price. Include probe replacement, maintenance, warranty limits and the downtime risk if a part is hard to source.',
        ],
      },
      {
        heading: 'Inspection checklist before buying refurbished',
        bullets: [
          'Test every probe port and every included probe',
          'Check image quality, artifacts and probe recognition',
          'Inspect probe lenses, cables, strain reliefs and connectors',
          'Ask what parts were replaced and whether a warranty applies',
          'Confirm software version, storage and DICOM compatibility',
          'Ask about installation, training and future service support',
        ],
      },
      {
        heading: 'Selling or trading in your old equipment',
        paragraphs: [
          'If you are replacing an existing machine, its value can sometimes offset part of the upgrade. Even non-working systems may be useful for refurbishment or parts. Send the make, model, condition and probe details for an assessment before you decide.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is a refurbished ultrasound machine reliable?',
        answer:
          'A properly refurbished machine with tested probes and a clear warranty can be reliable. Reliability depends on the condition of the system, the quality of the refurbishment and the availability of service support.',
      },
      {
        question: 'What should a refurbished ultrasound warranty cover?',
        answer:
          'Ask which components are covered, for how long and what is excluded, especially for probes. Get the terms in writing before purchase.',
      },
      {
        question: 'Should I buy a refurbished or new ultrasound machine?',
        answer:
          'Consider your clinical applications, budget, preferred features and tolerance for downtime. Compare the total cost of ownership, including probes, maintenance and support.',
      },
      {
        question: 'Can I sell my old ultrasound machine when upgrading?',
        answer:
          'Yes. We buy used, old and non-working ultrasound machines, probes and parts. Share the model, condition and photos for an assessment.',
      },
    ],
    related: [
      { label: 'Sell used or broken equipment', href: '/sell-used-ultrasound-machine-pakistan' },
      { label: 'Used ultrasound buying guide', href: '/guides/used-ultrasound-machine-buying-pakistan' },
      { label: 'Ultrasound machine price guide', href: '/ultrasound-machine-price-pakistan' },
      { label: 'Browse ultrasound machines', href: '/products/category/machines' },
      { label: 'Contact our team', href: '/contact' },
    ],
  },
]

export const contentPages: SeoContentPage[] = [...servicePages, ...guidePages]

export function findContentPage(pathname: string): SeoContentPage | undefined {
  return contentPages.find((page) => page.path === pathname)
}

export const contentPublishedDate = PUBLISHED
export const contentUpdatedDate = UPDATED

export function contentPagePublished(page: SeoContentPage): string {
  return page.published ?? contentPublishedDate
}

export function contentPageUpdated(page: SeoContentPage): string {
  return page.updated ?? page.published ?? contentUpdatedDate
}
