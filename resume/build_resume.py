"""Builds the résumé as an ATS-safe Word file: one column, no tables, text boxes,
headers, footers or images, standard section headings, contact details in the body.

  python3 resume/build_resume.py                 -> public/Shubham_Shinde_Resume.docx (the copy on the site)

Then make the PDF and the PNG that /resume shows:
  soffice --headless --convert-to pdf --outdir public public/Shubham_Shinde_Resume.docx
  pdftoppm -png -r 150 public/Shubham_Shinde_Resume.pdf page   -> save as public/shubham_resume.png and public/shubham_resume-2.png
Two pages at most; the results belong on page 1.
"""
import argparse

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_TAB_ALIGNMENT
from docx.opc.constants import RELATIONSHIP_TYPE as RT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
from docx.shared import Pt, Inches, RGBColor

NAME = 'Shubham Shinde'
TITLE = 'Digital Transformation | Ports, Logistics & Supply Chain | Process Automation & Applied AI'
CONTACT = ['Navi Mumbai, India (open to relocating)', '+91 9769872553', 'shubhamshindesunil.work@gmail.com', 'https://www.linkedin.com/in/shubham-shnd', 'https://github.com/shubhamshnd', 'https://www.shubhamshnd.in']

SUMMARY = (
    'Digital transformation professional with 3+ years in port operations at JSW Infrastructure, '
    "India's second-largest private port operator. Ran the build-versus-buy case that replaced a licensed port system "
    'with one built in-house (Rs. 5 crore, about $525K, saved), removed about 7,500 hours of manual reporting a year at Dharamtar and JNPA, '
    'and digitized 30+ processes across seven port sites. Work directly with unit heads, the CFO and the CEO, from business case and requirements through build, training and rollout. Lead a team of two and coordinate ERP vendors and SAP teams.'
)

EXPERIENCE = [
    ('Deputy Manager, Digital Solutions', 'JSW Infrastructure, Navi Mumbai', 'Oct 2026 – Present', [
        'Own PortBird, the in-house port ERP that runs vessel calls, barge and MBC operations, berth planning, services and invoicing at the Dharamtar dry bulk port and the JNPA liquid terminal. Lead a team of two who deliver its reports, modules, change requests (CRs) and support.',
        'Managed SAP integrations for four port management systems, two of them also covering SAP to GST, plus outbound messages from SAP to each system, coordinating the application vendors with the SAP PI and FICO teams.',
        'Integrated invoicing with SAP and the GST e-invoice portal, so finance enters each invoice once.',
        'Built a live operations view of every JSW Infrastructure port: discharge, berths, cargo mix, delays, tides and barge fleet, defined the same way for each site.',
        'Standardizing site process apps on OneNest, a multi-tenant platform with three apps so far that replaces siloed systems and separate deployments: each site is a tenant, with access by site and user and a configurable approval hierarchy. Manage user requirements, documentation and change requests while the team develops the modules and apps. Next: single sign-on for site-specific apps that cannot be hosted centrally.',
        'Built photo evidence for container damage claims at the MCTPL gate: ONNX models detect each container on RTSP camera streams and store timestamped images from every angle, so staff can email them from the app when an agent complains.',
        'Implemented Nagios for one central view of about 35 servers across sites, with more being added, coordinating with each site team and the IT heads.',
    ]),
    ('Assistant Manager, Digital Solutions Engineer', 'JSW Infrastructure, Navi Mumbai', 'Aug 2024 – Oct 2026', [
        'Ran the build-versus-buy evaluation and made the business case to replace a licensed port system with PortBird, saving Rs. 5 crore (about $525K) in licence cost and Rs. 20 lakh (about $21K) a year in maintenance across Dharamtar and JNPA.',
        'Led requirements workshops, user training and rollout with operations, finance and HSE teams across three sites; wrote the BRDs, solution designs and rollout plans, and set priorities with unit heads, the CFO and the CEO.',
        'Rebuilt PortBird for liquid bulk at JNPA: multi-parcel tanker calls, pipeline and tank-farm allocation, drag-and-drop berth planning, hourly pumping logs, NOR and laytime.',
        'Automated 90+ daily progress and MIS reports (50+ Dharamtar, 40+ JNPA) that were compiled by hand in Excel, using Python pipelines and removing about 7,500 hours of manual work a year (about 25 hours every working day).',
        'Moved 30+ paper processes onto one configurable Digital Logbook (EAV data model, approval workflows, RBAC), so every entry has an owner, a check and an approval trail; rolled it out to seven sites with a live Headcount Dashboard.',
        'Added Microsoft Entra ID sign-in and role-based access control to PortBird.',
        'Began leading a team of two on PortBird in May 2026.',
        'Shipped an LLM assistant (retrieval and text-to-SQL) that answers cargo, equipment and delay questions in one step, with a chart and the SQL behind each number.',
        'Built a Monte Carlo throughput forecast: a P10–P90 range for year-end cargo and the odds of hitting target.',
        'Built a data acquisition API from PostgreSQL to Azure Data Lake landing zones feeding the Databricks medallion (bronze) layer, owning schema and data-quality checks.',
        'Built energy monitoring for the Mangalore coal and container terminals: meters read through Moxa gateways and streamed through Kafka and Spark into PostgreSQL and a live dashboard.',
        'Built energy monitoring at Jaigarh, reading data straight from Siemens S7 PLCs.',
    ]),
    ('Graduate Engineer Trainee', 'JSW Infrastructure (Dharamtar Port), Raigad', 'Aug 2023 – Aug 2024', [
        'Built a weighbridge management system, reading weights over serial (PySerial), for 500–800 truck transactions a month at two sites, Dharamtar and South West Port, saving Rs. 10 lakh (about $10.5K) in licence, AMC and other costs.',
        'Replaced paper gate passes with online approvals, QR stickers and a Flutter app for security.',
        'Selected for the GET Excellence Program at MDI Gurgaon (2024).',
    ]),
]

SKILLS = [
    ('Transformation and delivery', 'Business cases, build versus buy, process mapping, process automation, requirements and BRDs, stakeholder and vendor management, user training, multi-site rollout, data governance and RBAC'),
    ('Ports and enterprise systems', 'Port ERP, berth planning, dry and liquid bulk, barge and MBC operations, laytime and demurrage, SAP integration (PI, FICO), GST e-invoicing'),
    ('AI and analytics', 'LLMs, RAG, text-to-SQL, agentic AI, LangGraph, MCP, Azure AI Foundry, Hugging Face, pgvector, computer vision (YOLO, ONNX, RTSP), forecasting, Monte Carlo simulation, KPI and operations dashboards'),
    ('Data and cloud', 'Python, SQL, PostgreSQL, Pandas, ETL/ELT pipelines, data modelling, Microsoft Azure (Data Lake Storage, Entra ID), Databricks, Delta Lake, Kafka, Spark'),
    ('Integration, OT and IoT', 'Siemens S7 PLC, Moxa gateways, serial devices, Nagios server monitoring'),
    ('Applications', 'Django, Flask, FastAPI, REST APIs, TypeScript, Node.js, Next.js, Flutter, Electron, Docker, Git'),
]

PROJECTS = [
    ('SCAI (https://github.com/shubhamshnd/SCAI)', 'Supply-chain AI agent for procurement and logistics questions, built with LangGraph, pgvector and FastAPI. Asks for missing details before it answers, and flags low confidence instead of guessing.'),
    ('ytmcp (https://pypi.org/project/ytmcp)', 'MCP server published on PyPI that gives AI assistants timestamped YouTube transcripts.'),
    ('LibreGuitar (https://github.com/shubhamshnd/libreguitar)', 'Free, open-source (MIT) guitar-learning app for Mac, Windows and Android that listens through the microphone and checks each chord.'),
]

EDUCATION = [
    ('PGPM (MBA), two-year weekend programme', 'Indian Institute of Management (IIM) Mumbai', 'Jul 2026 – Present',
     'Capstone: agentic AI for supply-chain decision support with a RAG pipeline over enterprise data.'),
    ('B.E. Computer Engineering', 'Ramrao Adik Institute of Technology, Navi Mumbai', '2019 – 2023',
     'CGPA 8.1. Grand Finalist, Smart India Hackathon 2023.'),
]

CERTS = 'Anthropic: Model Context Protocol, Claude Code in Action, Building with the Claude API (2025). Hugging Face: AI Agents (2025).'

FONT = 'Calibri'
ACCENT = RGBColor(0x0F, 0x3D, 0x5C)


def tight(p, before=0, after=0, line=1.0):
    pf = p.paragraph_format
    pf.space_before = Pt(before)
    pf.space_after = Pt(after)
    pf.line_spacing = line


def run(p, text, size=11, bold=False, color=None, italic=False):
    r = p.add_run(text)
    r.font.name = FONT
    r._element.rPr.rFonts.set(qn('w:eastAsia'), FONT)
    r.font.size = Pt(size)
    r.bold = bold
    r.italic = italic
    if color:
        r.font.color.rgb = color
    return r


def link(p, r, url):
    h = OxmlElement('w:hyperlink')
    h.set(qn('r:id'), p.part.relate_to(url, RT.HYPERLINK, is_external=True))
    p._p.replace(r._element, h)
    h.append(r._element)


def rule(p):
    # A bottom border on the heading paragraph: a line, not a shape, so parsers ignore it.
    pPr = p._p.get_or_add_pPr()
    bdr = OxmlElement('w:pBdr')
    b = OxmlElement('w:bottom')
    for k, v in (('val', 'single'), ('sz', '6'), ('space', '1'), ('color', '9AA7B0')):
        b.set(qn(f'w:{k}'), v)
    bdr.append(b)
    pPr.append(bdr)


def heading(doc, text):
    p = doc.add_paragraph(style='Heading 1')
    tight(p, before=11, after=4)
    p.paragraph_format.keep_with_next = True
    run(p, text.upper(), size=11.5, bold=True, color=ACCENT)
    rule(p)


def right_tab(p, width):
    p.paragraph_format.tab_stops.add_tab_stop(width, WD_TAB_ALIGNMENT.RIGHT)


def bullet(doc, text):
    p = doc.add_paragraph(style='List Bullet')
    tight(p, after=3, line=1.0)
    p.paragraph_format.left_indent = Inches(0.2)
    p.paragraph_format.first_line_indent = Inches(-0.14)
    run(p, text, size=10.8)


def build(out):
    doc = Document()
    s = doc.sections[0]
    s.page_height, s.page_width = Inches(11.69), Inches(8.27)  # A4
    s.left_margin = s.right_margin = Inches(0.75)
    s.top_margin = s.bottom_margin = Inches(0.65)
    width = s.page_width - s.left_margin - s.right_margin

    normal = doc.styles['Normal']
    normal.font.name = FONT
    normal.font.size = Pt(10)
    fonts = doc.styles['Heading 1'].element.rPr.rFonts  # drop the theme font so headings stay Calibri
    for a in ('asciiTheme', 'hAnsiTheme', 'eastAsiaTheme', 'cstheme'):
        fonts.attrib.pop(qn(f'w:{a}'), None)
    doc.styles['Heading 1'].font.name = FONT

    doc.core_properties.title = f'{NAME} Résumé'
    doc.core_properties.author = NAME

    p = doc.add_paragraph()
    tight(p)
    run(p, NAME, size=20, bold=True)
    p = doc.add_paragraph()
    tight(p, after=1)
    run(p, TITLE, size=11.5, bold=True, color=ACCENT)
    p = doc.add_paragraph()
    tight(p, after=2)
    for i, c in enumerate(CONTACT):
        if i:
            run(p, ' | ', size=9.2)
        r = run(p, c, size=9.2)
        if c.startswith('http'):
            link(p, r, c)

    heading(doc, 'Summary')
    p = doc.add_paragraph()
    tight(p, after=1)
    run(p, SUMMARY, size=10.8)

    heading(doc, 'Experience')
    for role, org, when, items in EXPERIENCE:
        p = doc.add_paragraph()
        tight(p, before=6, after=2)
        p.paragraph_format.keep_with_next = True
        right_tab(p, width)
        # Title and dates on one line, employer on the next: parsers can't split them when they share a line.
        run(p, role, size=11.2, bold=True)
        run(p, f'\t{when}', size=10.8)
        tight(p, before=6)
        p = doc.add_paragraph()
        tight(p, after=2)
        p.paragraph_format.keep_with_next = True
        run(p, org, size=10.8)
        for it in items:
            bullet(doc, it)

    heading(doc, 'Skills')
    for k, v in SKILLS:
        p = doc.add_paragraph()
        tight(p, after=1)
        run(p, f'{k}: ', size=10.8, bold=True)
        run(p, v, size=10.8)

    heading(doc, 'Open-Source and Side Projects')
    for k, v in PROJECTS:
        p = doc.add_paragraph()
        tight(p, after=1)
        run(p, f'{k}: ', size=10.8, bold=True)
        run(p, v, size=10.8)

    heading(doc, 'Education')
    for degree, school, when, note in EDUCATION:
        p = doc.add_paragraph()
        tight(p, before=1)
        right_tab(p, width)
        p.paragraph_format.keep_with_next = True
        run(p, degree, size=11, bold=True)
        run(p, f'\t{when}', size=10.8)
        p = doc.add_paragraph()
        tight(p)
        p.paragraph_format.keep_with_next = True
        run(p, school, size=10.8)
        p = doc.add_paragraph()
        tight(p, after=1)
        run(p, note, size=10.8)

    heading(doc, 'Certifications')
    p = doc.add_paragraph()
    tight(p)
    run(p, CERTS, size=10.8)

    doc.save(out)


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('out', nargs='?', default='public/Shubham_Shinde_Resume.docx')
    a = ap.parse_args()
    build(a.out)
    print(a.out)
