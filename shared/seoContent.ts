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
  sections: ContentSection[]
  faqs?: FaqItem[]
  related?: ContentLink[]
}

const PUBLISHED = '2026-12-05'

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
      'Understand what affects ultrasound machine prices in Pakistan, from system type and probes to warranty and after-sales support. Request a current quote from WTS.',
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
      'Common ultrasound machine problems explained: no power, blank screen, poor image quality, probe errors, overheating and connectivity faults. Know when to call a technician.',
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
      { label: 'Ultrasound maintenance service', href: '/ultrasound-machine-maintenance-pakistan' },
      { label: 'Ultrasound machine repair', href: '/ultrasound-machine-repair-pakistan' },
      { label: 'Probe care guide', href: '/guides/ultrasound-probe-care-and-repair' },
      { label: 'Contact our team', href: '/contact' },
    ],
  },
]

export const contentPages: SeoContentPage[] = [...servicePages, ...guidePages]

export function findContentPage(pathname: string): SeoContentPage | undefined {
  return contentPages.find((page) => page.path === pathname)
}

export const contentPublishedDate = PUBLISHED
