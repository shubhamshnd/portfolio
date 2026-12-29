"""Builds the résumé as an ATS-safe Word file: one column, no tables, text boxes,
headers, footers or images, standard section headings, contact details in the body.

  python3 resume/build_resume.py                 -> public/Shubham_Shinde_Resume.docx (no phone, for the site)
  python3 resume/build_resume.py --phone "+91 …" out.docx   -> private copy with a phone number

Then make the PDF and the PNG that /resume shows:
  soffice --headless --convert-to pdf --outdir public public/Shubham_Shinde_Resume.docx
  pdftoppm -png -r 150 -singlefile public/Shubham_Shinde_Resume.pdf public/shubham_resume
Keep it to one page.
"""
import argparse

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_TAB_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
from docx.shared import Pt, Inches, RGBColor

NAME = 'Shubham Shinde'
TITLE = 'Digital Transformation | Ports, Logistics & Supply Chain | Process Automation & Applied AI'
CONTACT = ['Navi Mumbai', 'shubhamshindesunil.work@gmail.com', 'linkedin.com/in/shubham-shnd', 'github.com/shubhamshnd', 'shubhamshnd.in']

SUMMARY = (
    'Digital transformation engineer with 3+ years in port operations at JSW Infrastructure, '
    "India's second-largest private port operator. Ran the build-versus-buy case that replaced a licensed port system "
    'with one built in-house, removed about 7,500 hours of manual reporting a year, and moved 30+ paper processes onto '
    'one platform across seven port sites. Works directly with unit heads, the CFO and the CEO. Promoted twice in three years.'
)

EXPERIENCE = [
    ('Deputy Manager, Digital Solutions Engineer', 'JSW Infrastructure, Navi Mumbai', 'Oct 2026 – Present', [
        'Own PortBird, the in-house port ERP running the dry bulk port at Dharamtar and the JNPA liquid terminal.',
        'Built barge and MBC arrival prediction for Dharamtar, so planners set berthing sequence and cargo priorities before arrival.',
        'Built a live operations view of every JSW Infrastructure port: discharge, berths, cargo mix, delays, tides and barges.',
    ]),
    ('Assistant Manager, Digital Solutions Engineer', 'JSW Infrastructure, Navi Mumbai', 'Aug 2024 – Oct 2026', [
        'Ran the build-versus-buy evaluation and made the business case to replace a licensed port system with PortBird, with no licence or annual maintenance fee at either site. Live at Dharamtar first, then rebuilt for liquid bulk at JNPA.',
        'Led requirements workshops, user training and rollout with operations, finance and HSE teams across three sites; wrote the BRDs, solution designs and rollout plans, and set priorities with unit heads, the CFO and the CEO.',
        'Automated 90+ daily progress and MIS reports (50+ Dharamtar, 40+ JNPA) that were compiled by hand in Excel, removing about 7,500 hours of manual work a year (about 25 hours every working day).',
        'Moved 30+ paper processes onto one configurable Digital Logbook, so every entry has an owner, a check and an approval trail; rolled it out to seven sites with a live Headcount Dashboard.',
        'Integrated invoicing with SAP and the GST e-invoice portal, so finance enters each invoice once.',
        'Shipped an LLM assistant (retrieval and text-to-SQL) that answers cargo, equipment and delay questions in one step and shows the SQL behind each number.',
        'Built a Monte Carlo throughput forecast: a P10–P90 range for year-end cargo and the odds of hitting target.',
        'Built a data acquisition API from PostgreSQL to Azure Data Lake and Databricks, owning schema and data-quality checks, and energy monitoring from Siemens S7 PLCs through Kafka and Spark.',
    ]),
    ('Graduate Engineer Trainee', 'JSW Infrastructure (Dharamtar Port), Raigad', 'Aug 2023 – Aug 2024', [
        'Built a weighbridge management system for 500–800 truck transactions a month at Dharamtar and South West Port.',
        'Replaced paper gate passes with online approvals, QR stickers and a mobile app for security; built camera-based speed checks (YOLO, ANPR) for port roads.',
        'Selected for the GET Excellence Program at MDI Gurgaon (2024).',
    ]),
]

SKILLS = [
    ('Transformation and delivery', 'Business cases, build versus buy, process mapping, process automation, requirements and BRDs, stakeholder management, user training, multi-site rollout, data governance and RBAC'),
    ('Ports and enterprise systems', 'Port ERP, berth planning, dry and liquid bulk, barge and MBC operations, SAP, GST e-invoicing, Siemens S7 PLC, Moxa'),
    ('AI and analytics', 'LLMs, RAG, text-to-SQL, agentic AI, MCP, YOLO, ONNX, forecasting, Monte Carlo simulation, operations dashboards'),
    ('Data and engineering', 'Python, SQL, PostgreSQL, Pandas, ETL/ELT, REST APIs, Azure (Data Lake Storage, Entra ID), Databricks, Delta Lake, Kafka, Spark, Django, Flask, Next.js, Flutter, Git'),
]

PROJECTS = [
    ('SCAI (github.com/shubhamshnd/SCAI)', 'Supply-chain AI agent for procurement and logistics questions. Asks for missing details before it answers, and flags low confidence instead of guessing.'),
    ('ytmcp (pypi.org/project/ytmcp)', 'Published MCP server that gives AI assistants YouTube transcripts.'),
]

EDUCATION = [
    ('PGPM (MBA), IIM Mumbai, weekend programme', 'Jul 2026 – Jul 2028 (expected)',
     'Capstone: agentic AI for supply-chain decision support with a RAG pipeline over enterprise data.'),
    ('B.E. Computer Engineering, Ramrao Adik Institute of Technology, Navi Mumbai', '2019 – 2023',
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


def run(p, text, size=10, bold=False, color=None, italic=False):
    r = p.add_run(text)
    r.font.name = FONT
    r._element.rPr.rFonts.set(qn('w:eastAsia'), FONT)
    r.font.size = Pt(size)
    r.bold = bold
    r.italic = italic
    if color:
        r.font.color.rgb = color
    return r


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
    p = doc.add_paragraph()
    tight(p, before=7, after=2)
    run(p, text.upper(), size=10.5, bold=True, color=ACCENT)
    rule(p)


def right_tab(p, width):
    p.paragraph_format.tab_stops.add_tab_stop(width, WD_TAB_ALIGNMENT.RIGHT)


def bullet(doc, text):
    p = doc.add_paragraph(style='List Bullet')
    tight(p, after=1, line=1.0)
    p.paragraph_format.left_indent = Inches(0.2)
    p.paragraph_format.first_line_indent = Inches(-0.14)
    run(p, text, size=9.8)


def build(phone, out):
    doc = Document()
    s = doc.sections[0]
    s.page_height, s.page_width = Inches(11.69), Inches(8.27)  # A4
    s.left_margin = s.right_margin = Inches(0.6)
    s.top_margin = s.bottom_margin = Inches(0.45)
    width = s.page_width - s.left_margin - s.right_margin

    normal = doc.styles['Normal']
    normal.font.name = FONT
    normal.font.size = Pt(10)

    doc.core_properties.title = f'{NAME} Résumé'
    doc.core_properties.author = NAME

    p = doc.add_paragraph()
    tight(p)
    run(p, NAME, size=20, bold=True)
    p = doc.add_paragraph()
    tight(p, after=1)
    run(p, TITLE, size=10.5, bold=True, color=ACCENT)
    p = doc.add_paragraph()
    tight(p, after=2)
    run(p, ' | '.join(CONTACT[:1] + ([phone] if phone else []) + CONTACT[1:]), size=8.8)

    heading(doc, 'Summary')
    p = doc.add_paragraph()
    tight(p, after=1)
    run(p, SUMMARY, size=9.8)

    heading(doc, 'Experience')
    for role, org, when, items in EXPERIENCE:
        p = doc.add_paragraph()
        tight(p, before=3)
        right_tab(p, width)
        run(p, role, size=10.2, bold=True)
        run(p, f', {org}', size=10)
        run(p, f'\t{when}', size=9.8)
        for it in items:
            bullet(doc, it)

    heading(doc, 'Skills')
    for k, v in SKILLS:
        p = doc.add_paragraph()
        tight(p, after=1)
        run(p, f'{k}: ', size=9.8, bold=True)
        run(p, v, size=9.8)

    heading(doc, 'Projects')
    for k, v in PROJECTS:
        p = doc.add_paragraph()
        tight(p, after=1)
        run(p, f'{k}: ', size=9.8, bold=True)
        run(p, v, size=9.8)

    heading(doc, 'Education')
    for school, when, note in EDUCATION:
        p = doc.add_paragraph()
        tight(p, before=1)
        right_tab(p, width)
        run(p, school, size=10, bold=True)
        run(p, f'\t{when}', size=9.8)
        p = doc.add_paragraph()
        tight(p, after=1)
        run(p, note, size=9.8)

    heading(doc, 'Certifications')
    p = doc.add_paragraph()
    tight(p)
    run(p, CERTS, size=9.8)

    doc.save(out)


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--phone', default='')
    ap.add_argument('out', nargs='?', default='public/Shubham_Shinde_Resume.docx')
    a = ap.parse_args()
    build(a.phone, a.out)
    print(a.out)
