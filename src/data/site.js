// Everything on the page comes from this file. Edit text here, not in components.

// One place for the public URL.
export const SITE = 'https://www.shubhamshnd.in'

export const profile = {
  name: 'Shubham Shinde',
  title: 'Digital Solutions Engineer · Ports & Logistics',
  // Hero: one line on what I do, one line of proof.
  lead: 'I build the software a port runs on.',
  summary:
    'In-house port ERP, live operations dashboards and AI on operations data, in daily use at seven JSW Infrastructure sites. Promoted twice in three years.',
  // Above the fold: what I'm looking for, and where.
  openTo:
    'Open to solutions engineering, data and AI engineering, and digital transformation roles in ports, logistics and supply chain. Based in Mumbai, open to relocating to the GCC, Singapore or Europe.',
  role: 'Deputy Manager, Digital Solutions Engineer',
  company: 'JSW Infrastructure',
  location: 'Navi Mumbai, India',
  education: [
    'B.E. Computer Engineering, Ramrao Adik Institute of Technology, 2023 · CGPA 8.1',
    'PGPM (MBA), IIM Mumbai, weekend programme, 2026 – 2028',
  ],
  intro: [
    "I joined JSW Infrastructure, India's second-largest private port operator, as a graduate engineer trainee in 2023. I sit with shift in-charges, planners and finance, find where the hours and the demurrage go, write the requirements operations, finance and IT sign off on, then build the system myself and roll it out site by site.",
    "The biggest one is PortBird, a port ERP that replaced a licensed system at Dharamtar and then ran the JNPA liquid terminal on the same core, with invoices posting to SAP and the GST portal without re-entry. Around it: automated reporting, a live view of every JSW port, and an LLM assistant that answers operations questions with the SQL behind each number.",
  ],
  // Headline numbers in the hero. All confirmed by Shubham (see PRODUCT.md).
  highlights: [
    { value: '7', label: 'port sites running my systems' },
    { value: '30+', label: 'processes automated' },
    { value: '90+', label: 'reports automated' },
    { value: '7,500 h', label: 'manual work removed a year' },
  ],
  email: 'shubhamshindesunil.work@gmail.com',
  // From Google Search Console > Add property > HTML tag: the content="..." value only.
  googleVerification: '',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shubham-shnd/' },
    { label: 'GitHub', href: 'https://github.com/shubhamshnd' },
    { label: 'Résumé', href: '/resume' },
  ],
}

// Roles, newest first. The promotions are the point.
export const experience = [
  {
    role: 'Deputy Manager, Digital Solutions Engineer',
    when: 'Oct 2026 – now',
    org: 'JSW Infrastructure, Navi Mumbai',
    text: 'Own the port ERP and the network-wide operations view. Barge and MBC arrival prediction for berth planning at Dharamtar.',
  },
  {
    role: 'Assistant Manager, Digital Solutions Engineer',
    when: 'Aug 2024 – Oct 2026',
    org: 'JSW Infrastructure, Navi Mumbai',
    text: 'Built PortBird for dry and liquid bulk, SAP and GST e-invoicing, 90+ automated reports, and the Digital Logbook and Headcount platforms across seven sites.',
  },
  {
    role: 'Graduate Engineer Trainee',
    when: 'Aug 2023 – Aug 2024',
    org: 'JSW Dharamtar Port, Raigad',
    text: 'Weighbridge integration for 500–800 truck transactions a month, QR gate passes, and YOLO speed checks on port roads. Selected for the GET Excellence Program at MDI Gurgaon.',
  },
]

// Where my systems run. Shown as one line under Experience.
export const sites = ['JSW Dharamtar Port', 'JSW JNPA Liquid Terminal', 'JSW Jaigarh Port', 'JSW South West Port, Goa', 'JSW Mangalore Port', 'Keni', 'MCPL', 'MCTPL']

// For hiring managers outside India: the practical questions, answered up front.
export const abroad = [
  ['Where', 'UAE, Saudi Arabia, Qatar, Oman, Singapore and Europe.'],
  ['Visa', 'Needs an employer-sponsored work visa. Can relocate within a notice period.'],
  ['Terminals', 'Dry bulk (coal, iron ore), liquid bulk, barge and MBC transshipment.'],
]

// areas: AI / Data / IoT/OT / ERP / Apps, used by the Work filter.
// sites: where a JSW-wide project is running, shown as a count.
// stats: short proof lines shown in accent.
// media: files in /public/projects/<id>/ — images (.png/.jpg/.webp), videos (.mp4/.webm) or a YouTube link (first item).
export const projects = [
  {
    id: 'portbird',
    areas: ['ERP', 'Data'],
    name: 'PortBird: port ERP for dry bulk',
    summary: 'Replaced a licensed port system at Dharamtar. Vessel calls, barge and MBC operations, berth planning, services and invoicing in one system the port owns, with no licence or maintenance fee.',
    stats: ['No licence or AMC fee'],
    stack: ['Python', 'PostgreSQL', 'SAP API', 'GST API', 'Azure Data Lake', 'Entra ID'],
    media: [
      'https://youtu.be/BC4qWmioQ4s',
      '/projects/portbird/02-home.webp',
      '/projects/portbird/03-vcn01.webp',
      '/projects/portbird/04-mbc01.webp',
      '/projects/portbird/01-login.webp',
    ],
  },
  {
    id: 'rag-reporting',
    areas: ['AI'],
    name: 'Operations assistant (LLM, RAG, text-to-SQL)',
    summary: 'Ask about cargo, equipment or delays in plain English and get an answer with a chart, plus the SQL behind it so every number can be checked.',
    stats: [],
    stack: ['LLM', 'RAG', 'Text-to-SQL', 'PostgreSQL'],
    media: ['/projects/rag-reporting/14-ai-chat.webp', '/projects/rag-reporting/15-ai-chart.webp', '/projects/rag-reporting/16-ai-sql.webp'],
  },
  {
    id: 'portbird-liquid',
    areas: ['ERP', 'Data'],
    name: 'PortBird for the JNPA liquid terminal',
    summary: 'The same core rebuilt for liquid bulk: multi-parcel tanker calls tied to pipelines and tank-farm terminals, drag-and-drop berth planning, hourly pumping logs, and NOR and pilot times feeding laytime and delay checks.',
    stats: [],
    stack: ['Python', 'PostgreSQL', 'SAP API', 'GST API'],
    media: [
      '/projects/portbird-jnpa/app3.webp',
      '/projects/portbird-jnpa/app2.webp',
      '/projects/portbird-jnpa/app6.webp',
      '/projects/portbird-jnpa/app4.webp',
      '/projects/portbird-jnpa/app5.webp',
      '/projects/portbird-jnpa/app1.webp',
    ],
  },
  {
    id: 'cargo-prediction',
    areas: ['AI', 'Data'],
    name: 'Throughput forecast and arrival planner',
    summary: "Monte Carlo simulation on the port's own seasonality: a P10 to P90 range for year-end throughput, the odds of hitting target, and an arrival planner that turns ETAs into an hour-by-hour plan.",
    stats: [],
    stack: ['Python', 'Monte Carlo simulation', 'Forecasting'],
    media: ['/projects/cargo-prediction/12-forecast.webp', '/projects/cargo-prediction/13-forecast-scenarios.webp', '/projects/cargo-prediction/arrival-planner.webp'],
  },
  {
    id: 'sap-gst',
    areas: ['ERP'],
    name: 'SAP and GST e-invoicing',
    summary: 'Invoices raised in PortBird are e-invoiced on the GST portal and posted to SAP automatically, so finance never keys them in twice.',
    stats: [],
    stack: ['SAP API', 'GST e-invoice API', 'Python'],
    media: ['/projects/sap-gst/10-sap.webp', '/projects/sap-gst/08-invoices.webp'],
  },
  {
    id: 'automated-reports',
    areas: ['Data'],
    name: 'Automated reporting',
    summary: 'Daily progress and MIS reports that used to be compiled by hand in Excel, now built by Python pipelines from PortBird and the other site systems.',
    // hours = hours per working day × ~300 working days
    stats: ['90+ reports (50+ Dharamtar, 40+ JNPA)', '~7,500 hours a year'],
    stack: ['Python', 'PostgreSQL'],
    media: [
      '/projects/automated-reports/05-rp01.webp',
      '/projects/automated-reports/05b-rp01-full.webp',
      '/projects/automated-reports/06-port-overview.webp',
      '/projects/automated-reports/jnpa-reports1.webp',
      '/projects/automated-reports/jnpa-reports2.webp',
    ],
  },
  {
    id: 'central-dashboard',
    areas: ['Data'],
    name: 'Network operations view',
    summary: "One live map of every JSW Infrastructure port and terminal. Pick a port to see today's discharge, berths, cargo mix, delays, tides and the barge fleet, defined the same way everywhere.",
    stats: [],
    stack: [],
    media: [
      'https://youtu.be/DTitukTEaww',
      '/projects/central-dashboard/01.webp',
      '/projects/central-dashboard/02.webp',
      '/projects/central-dashboard/03.webp',
      '/projects/central-dashboard/04.webp',
    ],
  },
  {
    id: 'ops-dashboards',
    areas: ['Data'],
    name: 'Port operations dashboards',
    summary: 'Live operations for Jaigarh and South West Port: berth and anchorage status, cargo against target, rake loading, truck and vessel turnaround, yard stock and demurrage.',
    stats: [],
    stack: [],
    media: [
      '/projects/jaigarh-ops/01.webp',
      '/projects/jaigarh-ops/02.webp',
      '/projects/jaigarh-ops/03.webp',
      '/projects/swpl-ops/01.webp',
      '/projects/swpl-ops/02.webp',
      '/projects/swpl-ops/03.webp',
    ],
  },
  {
    id: 'digital-logbook',
    areas: ['Apps'],
    name: 'Digital Logbook',
    summary: 'One configurable platform instead of an app per paper register. An EAV data model means a new register is configured, not coded, with approvals, data ownership and role-based access.',
    stats: ['30+ processes digitized'],
    sites: ['DPPL', 'SWPL', 'JPL', 'JNPA', 'Keni', 'MCPL', 'MCTPL'],
    stack: ['EAV', 'RBAC', 'Workflows'],
    media: ['https://youtu.be/K5eaKjdn3os', '/projects/digital-logbook/01.webp'],
  },
  {
    id: 'headcount-dashboard',
    areas: ['Data'],
    name: 'Live headcount',
    summary: 'Built on the existing punch-in system after HR said they could not track manpower on site: live headcount by site, shift, department and contractor, with alerts for anyone who has not punched out.',
    stats: [],
    sites: ['DPPL', 'SWPL', 'JPL', 'JNPA', 'Keni', 'MCPL', 'MCTPL'],
    stack: [],
    media: ['/projects/headcount-dashboard/01.webp', '/projects/headcount-dashboard/02.webp'],
  },
  {
    id: 'anpr-speed',
    areas: ['AI', 'IoT/OT'],
    name: 'Vehicle speed detection',
    summary: 'Speed checks on port roads: YOLO detects vehicles, an ANPR model on ONNX reads the plates, and violations go to a live dashboard and reports.',
    stats: [],
    stack: ['YOLO', 'ANPR', 'ONNX', 'Flask'],
    media: ['/projects/anpr-speed/01.webp', '/projects/anpr-speed/02.webp'],
  },
  {
    id: 'energy-monitoring',
    areas: ['IoT/OT', 'Data'],
    name: 'Energy monitoring from PLCs and meters',
    summary: 'Energy meters read through Moxa gateways at Mangalore and straight off Siemens S7 PLCs at Jaigarh, streamed through Kafka and Spark into PostgreSQL and a live dashboard.',
    stats: [],
    stack: ['Moxa', 'Siemens S7', 'Kafka', 'Spark', 'PostgreSQL'],
    media: ['/projects/mangalore-ems/01.webp', '/projects/mangalore-ems/02.webp'],
  },
]

// Capabilities beyond the code.
export const capabilities = ['Requirements and BRDs', 'Process mapping', 'Build versus buy', 'Phased multi-site rollout', 'Data governance and RBAC']

// Technology, only what the projects above actually use.
export const tech = ['Python', 'SQL', 'PostgreSQL', 'Azure Data Lake', 'Databricks', 'Kafka', 'Spark', 'LLMs, RAG, text-to-SQL', 'YOLO', 'ONNX', 'Hugging Face', 'SAP and GST APIs', 'Siemens S7', 'Django', 'Flask', 'Next.js', 'Flutter', 'Electron']

// Flagship work. project = id in `projects` (for its screens).
export const cases = [
  {
    project: 'portbird',
    title: 'Replacing a licensed port system with one built in-house',
    client: 'JSW Dharamtar Port, then JSW JNPA Liquid Terminal',
    role: 'Business case, architecture, build and rollout',
    problem: 'Operations, billing and reporting were split between a licensed port system, spreadsheets and separate posting to SAP and the GST portal. The product did not follow how the port runs its barges and MBCs, and the port did not own its data.',
    decision: 'Build in-house rather than renew or buy: a port ERP shaped around our own vessel, barge and berth processes, with SAP and GST integrated so an invoice is entered once. Live at Dharamtar first, then rebuilt for the liquid terminal on the same core.',
    impact: ['No licence or annual maintenance fee at either site', '90+ reports automated (50+ Dharamtar, 40+ JNPA)', 'About 7,500 hours of manual reporting removed a year', 'Invoices posted to SAP without re-entry'],
  },
  {
    project: 'rag-reporting',
    title: 'Answering operations questions in plain English',
    client: 'Port operations and management, Dharamtar',
    role: 'Design and build',
    problem: 'Questions like which equipment handled the most cargo, or which delays were most common, needed someone to pull data and build a one-off report.',
    decision: 'An LLM assistant with retrieval that writes the query against operations data and always shows its date range and the SQL behind the answer, so every number can be checked. Built into PortBird next to the reports people already use.',
    impact: ['An answer and a chart in one step', 'Every number comes with the query that produced it'],
  },
  {
    project: 'digital-logbook',
    title: 'Digitising registers across seven sites',
    client: 'Operations, safety and admin teams, JSW Infrastructure',
    role: 'Architecture, build and rollout',
    problem: 'Routine processes ran on paper registers and spreadsheets, each in its own format, with no owner or approval trail.',
    decision: 'One configurable platform instead of an app per register or a low-code licence. An EAV data model makes a new register a configuration, with approval workflows, data ownership and role-based access built in.',
    impact: ['30+ processes digitized', 'Live at seven sites', 'Every entry has an owner, validation and an approval trail'],
  },
]

// LinkedIn recommendations, quoted as written (trims marked with an ellipsis).
export const testimonials = [
  {
    quote: 'His ability to understand the requirements of end users, business stakeholders, and top management is truly exceptional. … One of his standout contributions was the development of a comprehensive Management Port Dashboard, which he delivered within a tight timeline. It was not only technically sound but also strategically valuable for decision-making.',
    name: 'Sambasiva Rao Gattu',
    title: 'Head IT · Maritime Digital Transformation Leader',
    note: 'Worked together at JSW Infrastructure, Aug 2025',
  },
  {
    quote: 'What makes Shubham special is his disciplined work ethic and a go-getter attitude. He doesn’t shy away from complexity—instead, he thrives in it.',
    name: 'Manish Gupta',
    title: 'Executive Vice President, JSW Infrastructure',
    note: 'Senior colleague, Jul 2025',
  },
  {
    quote: 'His contributions in digitalization, smart port technologies, and business applications are truly commendable. A self reliant developer and tester, Shubham consistently delivers quality digital solutions.',
    name: 'Arabinda Moharana',
    title: 'IT Infrastructure Head · Ports, Logistics, Oil & Gas',
    note: 'Same team, Jul 2025',
  },
]
