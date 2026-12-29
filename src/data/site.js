// Everything on the page comes from this file. Edit text here, not in components.

// One place for the public URL.
export const SITE = 'https://www.shubhamshnd.in'

export const profile = {
  name: 'Shubham Shinde',
  title: 'Digital transformation · Ports and operations',
  // Hero: one line on what I do, one line of proof.
  lead: 'I map how operations really run, then build and roll out the fix.',
  summary:
    'I ran the build-versus-buy case that replaced a licensed port system with one built in-house, automated 90+ reports at two ports, and digitized 30+ processes across seven port sites. PGPM (MBA) at IIM Mumbai.',
  // Above the fold: what I'm looking for, and where.
  openTo:
    'Open to digital transformation, process excellence and AI consulting roles, and to transformation roles at port, logistics and supply chain companies. Based in Mumbai, open to remote work and to relocating.',
  role: 'Deputy Manager, Digital Solutions',
  company: 'JSW Infrastructure',
  location: 'Navi Mumbai, India',
  education: [
    'B.E. Computer Engineering, Ramrao Adik Institute of Technology, 2023 · CGPA 8.1',
    'PGPM (MBA), IIM Mumbai, weekend programme, 2026 – 2028',
  ],
  intro: [
    "I joined JSW Infrastructure, India's second-largest private port operator, as a graduate engineer trainee in 2023. Most of my work starts the same way. I sit with shift in-charges, planners, finance and HSE, map how the process really runs, and find where the hours and the demurrage go. Then I write the business case and the requirements that operations, finance and IT sign off on, set priorities with unit heads, the CFO and the CEO, build the system, train the people who'll use it, and roll it out site by site.",
    "That's how a licensed port system was replaced. I ran the build-versus-buy evaluation, built PortBird in-house, and moved Dharamtar and then the JNPA liquid terminal onto it, with invoices posting to SAP and the GST portal without re-entry. Around it sit 90+ automated reports, a live view of every JSW port, and an AI assistant that answers operations questions and shows the SQL behind each number.",
    "I'm now doing my PGPM (MBA) at IIM Mumbai on weekends, with a capstone on AI for supply-chain decisions. I'd like my next role to do this work across more companies.",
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

// Roles, newest first. Trainee to Assistant Manager was a confirmation, not a promotion.
export const experience = [
  {
    role: 'Deputy Manager, Digital Solutions',
    when: 'Oct 2026 – now',
    org: 'JSW Infrastructure, Navi Mumbai',
    text: 'Own the port ERP and the network-wide operations view, and lead a team of two who deliver PortBird\'s reports, modules, change requests and support. Managed SAP integrations for four port management systems, two of them also covering SAP to GST, with the application vendors and the SAP PI and FICO teams. Invoices post to SAP and the GST portal without re-entry. Now standardizing site process apps on OneNest, one platform with each site as a tenant and three apps so far: the team develops the modules and apps, and I manage user requirements, documentation and change requests. Also built photo evidence for container damage claims at the MCTPL gate, and set up Nagios with the site teams and IT heads for one view of about 35 servers.',
  },
  {
    role: 'Assistant Manager, Digital Solutions Engineer',
    when: 'Aug 2024 – Oct 2026',
    org: 'JSW Infrastructure, Navi Mumbai',
    text: 'Built PortBird for dry and liquid bulk, 90+ automated reports, and the Digital Logbook and Headcount platforms across seven sites. Began leading a team of two on PortBird in May 2026.',
  },
  {
    role: 'Graduate Engineer Trainee',
    when: 'Aug 2023 – Aug 2024',
    org: 'JSW Dharamtar Port, Raigad',
    text: 'Weighbridge system for 500–800 truck transactions a month at Dharamtar and South West Port, saving ₹10 lakh (about $10.5K) in licence, maintenance and other costs. QR gate passes. Selected for the GET Excellence Program at MDI Gurgaon.',
  },
]

// One line under Skills. Also how search engines find /libreguitar from the home page.
export const sideProject = { text: 'Outside work, I made', label: 'LibreGuitar, a free guitar learning app', href: '/libreguitar' }

// Where my systems run. Shown as one line under Experience.
export const sites = ['JSW Dharamtar Port', 'JSW JNPA Liquid Terminal', 'JSW Jaigarh Port', 'JSW South West Port, Goa', 'Keni', 'MCPL', 'MCTPL']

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
    summary: 'Replaced a licensed port system at Dharamtar. Vessel calls, barge and MBC operations, berth planning, services and invoicing in one system the port owns, with no licence or maintenance fee. My team of two delivers reports, modules, change requests and support.',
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
    id: 'onenest',
    areas: ['Apps'],
    name: 'OneNest: one platform for site process apps',
    summary: 'A standard home for process automation apps, to replace siloed systems and a separate deployment at each site. Each site is a tenant, with access set by site and by user and an approval hierarchy that is configured, not coded. The team develops the modules and apps; I manage user requirements, documentation and change requests. Single sign-on for site-specific apps that can\'t be hosted centrally is next.',
    stats: ['3 apps so far'],
    stack: ['Python', 'Flask', 'RBAC', 'Multi-tenant'],
    media: [],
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
    id: 'container-damage',
    areas: ['AI', 'IoT/OT'],
    name: 'Container damage evidence at the gate',
    summary: 'ONNX models read RTSP camera streams at the MCTPL gate, detect each container and capture it from every angle, with timestamps. If an agent complains about damage, staff email the gate photos straight from the app.',
    stats: [],
    sites: ['MCTPL'],
    stack: ['ONNX', 'RTSP', 'Computer vision'],
    media: [],
  },
  {
    id: 'mangalore-ems',
    areas: ['IoT/OT', 'Data'],
    name: 'Energy monitoring, Mangalore (Moxa)',
    summary: 'Energy meters at the Mangalore coal and container terminals, read through Moxa gateways and streamed through Kafka and Spark into PostgreSQL and a live dashboard.',
    stats: [],
    sites: ['MCPL', 'MCTPL'],
    stack: ['Moxa', 'Kafka', 'Spark', 'PostgreSQL'],
    media: ['/projects/mangalore-ems/01.webp', '/projects/mangalore-ems/02.webp'],
  },
  {
    id: 'weighbridge',
    areas: ['IoT/OT', 'Apps'],
    name: 'Weighbridge system',
    summary: 'Reads truck weights straight from the weighbridge over a serial connection, so nobody types them in. Handles 500–800 truck transactions a month at Dharamtar and South West Port, and replaced a vendor product.',
    stats: ['₹10 lakh (about $10.5K) saved'],
    sites: ['DPPL', 'SWPL'],
    stack: ['Python', 'PySerial', 'Electron'],
    media: ['/projects/weighbridge/01.webp'],
  },
  {
    id: 'jaigarh-ems',
    areas: ['IoT/OT', 'Data'],
    name: 'Energy monitoring, Jaigarh (Siemens S7)',
    summary: 'Energy data for JSW Jaigarh Port, read straight off the Siemens PLCs over S7.',
    stats: [],
    sites: ['JPL'],
    stack: ['Siemens S7', 'PLC'],
    media: [],
  },
]

// Capabilities beyond the code.
export const capabilities = ['Requirements and BRDs', 'Process mapping', 'Business cases and build versus buy', 'Stakeholder management', 'User training', 'Phased multi-site rollout', 'Data governance and RBAC']

// Technology, only what the projects above actually use.
export const tech = ['Python', 'SQL', 'PostgreSQL', 'Azure Data Lake', 'Databricks', 'Kafka', 'Spark', 'LLMs, RAG, text-to-SQL', 'ONNX', 'Hugging Face', 'SAP and GST APIs', 'Siemens S7', 'Nagios', 'Django', 'Flask', 'Next.js', 'Flutter', 'Electron']

// Flagship work, written as engagements: situation, what I did, result. The title carries the result,
// so a closed card on a phone still shows a number. project = id in `projects` (for its screens).
export const cases = [
  {
    project: 'portbird',
    title: 'Replacing a licensed port system: no licence fee, about 7,500 hours of reporting removed a year',
    client: 'JSW Dharamtar Port, then JSW JNPA Liquid Terminal',
    role: 'Business case, requirements, build and rollout',
    problem: "Operations, billing and reporting were split between a licensed port system, spreadsheets and separate posting to SAP and the GST portal. The product didn't follow how the port runs its barges and MBCs, and the port didn't own its data.",
    decision: 'Ran the build-versus-buy evaluation and made the case to build in-house. Wrote the requirements with operations, finance and IT, then built PortBird around the port\'s own vessel, barge and berth processes, with SAP and GST integrated so an invoice is entered once. Live at Dharamtar first, then rebuilt for the liquid terminal on the same core.',
    impact: ['₹5 crore (about $525K) saved in licence cost, and ₹20 lakh (about $21K) a year in maintenance across Dharamtar and JNPA', '90+ reports automated (50+ Dharamtar, 40+ JNPA)', 'About 7,500 hours of manual reporting removed a year', 'Invoices post to SAP without re-entry'],
  },
  {
    project: 'digital-logbook',
    title: 'Moving 30+ paper processes onto one platform across seven sites',
    client: 'Operations, safety and admin teams, JSW Infrastructure',
    role: 'Architecture, build and rollout',
    problem: 'Routine processes ran on paper registers and spreadsheets, each in its own format, with no owner or approval trail.',
    decision: 'Chose one configurable platform over an app per register or a low-code licence, so a new register is set up, not coded. Approvals, data ownership and role-based access are built in. Rolled it out site by site.',
    impact: ['30+ processes digitized', 'Live at seven sites', 'Every entry has an owner, a check and an approval trail'],
  },
  {
    project: 'rag-reporting',
    title: 'Operations questions answered in one step, with the SQL behind every number',
    client: 'Port operations and management, Dharamtar',
    role: 'Design and build',
    problem: 'Questions like which equipment handled the most cargo, or which delays were most common, needed someone to pull data and build a one-off report.',
    decision: 'Built an AI assistant (an LLM with retrieval and text-to-SQL) into PortBird, next to the reports people already use. Every answer shows its date range and the query behind it, so each number can be checked.',
    impact: ['An answer and a chart in one step', 'Every number comes with the query that produced it'],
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
