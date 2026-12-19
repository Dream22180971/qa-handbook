#!/usr/bin/env python3
"""Generate Word (.docx) versions of the public Markdown document templates.

Usage:
    python scripts/build-resource-docx.py

Requires: python-docx
"""
from __future__ import annotations

import re
from pathlib import Path

from docx import Document
from docx.enum.section import WD_ORIENT
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "public" / "resources"

TEMPLATES = [
    ("test-plan-template.md", "test-plan-template.docx", "测试计划模板"),
    ("test-case-template.md", "test-case-template.docx", "测试用例模板"),
    ("defect-report-template.md", "defect-report-template.docx", "缺陷报告模板"),
    ("test-report-template.md", "test-report-template.docx", "测试报告模板"),
]

INK = RGBColor(0x11, 0x15, 0x12)
GREEN = RGBColor(0x14, 0x50, 0x3A)
MUTED = RGBColor(0x4A, 0x55, 0x4C)
SEAL = RGBColor(0xB3, 0x45, 0x18)
CODE = RGBColor(0x1D, 0x55, 0x40)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)

TABLE_HEADER_FILL = "1D6A4B"
TABLE_ALT_FILL = "F4F6F1"
QUOTE_FILL = "F4F6F1"
CODE_FILL = "F2F5EE"

BODY_SIZE = 10.5
TABLE_SIZE = 8.8


def set_run_font(run, east: str = "宋体", ascii_font: str = "Calibri", size: float | None = None,
                 bold: bool | None = None, color: RGBColor | None = None) -> None:
    run.font.name = ascii_font
    rpr = run._element.get_or_add_rPr()
    rfonts = rpr.rFonts
    if rfonts is None:
        rfonts = OxmlElement("w:rFonts")
        rpr.insert(0, rfonts)
    rfonts.set(qn("w:ascii"), ascii_font)
    rfonts.set(qn("w:hAnsi"), ascii_font)
    rfonts.set(qn("w:eastAsia"), east)
    if size is not None:
        run.font.size = Pt(size)
    if bold is not None:
        run.bold = bold
    if color is not None:
        run.font.color.rgb = color


def shade_paragraph(paragraph, fill: str) -> None:
    ppr = paragraph._p.get_or_add_pPr()
    shd = ppr.find(qn("w:shd"))
    if shd is None:
        shd = OxmlElement("w:shd")
        ppr.append(shd)
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), fill)


def shade_cell(cell, fill: str) -> None:
    tcpr = cell._tc.get_or_add_tcPr()
    shd = tcpr.find(qn("w:shd"))
    if shd is None:
        shd = OxmlElement("w:shd")
        tcpr.append(shd)
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), fill)


def repeat_table_header(row) -> None:
    trpr = row._tr.get_or_add_trPr()
    tbl_header = OxmlElement("w:tblHeader")
    tbl_header.set(qn("w:val"), "true")
    trpr.append(tbl_header)


def add_page_field(paragraph) -> None:
    run = paragraph.add_run()
    fld_begin = OxmlElement("w:fldChar")
    fld_begin.set(qn("w:fldCharType"), "begin")
    instr = OxmlElement("w:instrText")
    instr.set(qn("xml:space"), "preserve")
    instr.text = " PAGE "
    fld_sep = OxmlElement("w:fldChar")
    fld_sep.set(qn("w:fldCharType"), "separate")
    text = OxmlElement("w:t")
    text.text = "1"
    fld_end = OxmlElement("w:fldChar")
    fld_end.set(qn("w:fldCharType"), "end")
    run._r.append(fld_begin)
    run._r.append(instr)
    run._r.append(fld_sep)
    run._r.append(text)
    run._r.append(fld_end)
    set_run_font(run, ascii_font="Calibri", size=8, color=MUTED)


INLINE_RE = re.compile(r"(\*\*.+?\*\*|`[^`]+`|<[^<>\n]+>)")


def add_inline(paragraph, text: str, size: float = BODY_SIZE, color: RGBColor | None = None,
               base_bold: bool = False) -> None:
    tokens = INLINE_RE.split(text)
    for token in tokens:
        if not token:
            continue
        if token.startswith("**") and token.endswith("**") and len(token) > 4:
            run = paragraph.add_run(token[2:-2])
            set_run_font(run, size=size, bold=True, color=color)
        elif token.startswith("`") and token.endswith("`") and len(token) > 2:
            run = paragraph.add_run(token[1:-1])
            set_run_font(run, ascii_font="Consolas", size=max(size - 0.6, 8), bold=base_bold, color=CODE)
        elif token.startswith("<") and token.endswith(">"):
            run = paragraph.add_run(token)
            set_run_font(run, size=size, bold=base_bold, color=SEAL)
        else:
            run = paragraph.add_run(token)
            set_run_font(run, size=size, bold=base_bold, color=color)


def add_heading(doc: Document, text: str, level: int) -> None:
    style = {1: "Title", 2: "Heading 1", 3: "Heading 2", 4: "Heading 3"}[level]
    p = doc.add_paragraph(style=style)
    p.paragraph_format.keep_with_next = True
    p.paragraph_format.space_before = Pt({1: 0, 2: 14, 3: 12, 4: 10}[level])
    p.paragraph_format.space_after = Pt({1: 8, 2: 6, 3: 4, 4: 4}[level])
    size = {1: 20, 2: 14, 3: 12, 4: 11}[level]
    color = {1: INK, 2: GREEN, 3: INK, 4: INK}[level]
    tokens = INLINE_RE.split(text)
    for token in tokens:
        if not token:
            continue
        if token.startswith("<") and token.endswith(">"):
            run = p.add_run(token)
            set_run_font(run, east="微软雅黑", size=size, bold=True, color=SEAL)
        else:
            run = p.add_run(token)
            set_run_font(run, east="微软雅黑", size=size, bold=True, color=color)


def add_body_paragraph(doc: Document, text: str) -> None:
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(4)
    p.paragraph_format.line_spacing = 1.35
    add_inline(p, text, size=BODY_SIZE, color=INK)


def add_bullet(doc: Document, text: str) -> None:
    p = doc.add_paragraph(style="List Bullet")
    p.paragraph_format.space_after = Pt(2)
    p.paragraph_format.line_spacing = 1.3
    add_inline(p, text, size=BODY_SIZE, color=INK)


def add_numbered(doc: Document, text: str) -> None:
    p = doc.add_paragraph()
    p.paragraph_format.left_indent = Cm(0.65)
    p.paragraph_format.space_after = Pt(2)
    p.paragraph_format.line_spacing = 1.3
    add_inline(p, text, size=BODY_SIZE, color=INK)


def add_quote(doc: Document, text: str) -> None:
    p = doc.add_paragraph()
    p.paragraph_format.left_indent = Cm(0.3)
    p.paragraph_format.space_before = Pt(2)
    p.paragraph_format.space_after = Pt(6)
    p.paragraph_format.line_spacing = 1.3
    shade_paragraph(p, QUOTE_FILL)
    add_inline(p, text, size=9.5, color=MUTED)


def parse_table(lines: list[str]) -> list[list[str]]:
    rows: list[list[str]] = []
    for line in lines:
        stripped = line.strip()
        if not stripped.startswith("|"):
            continue
        cells = [c.strip() for c in stripped.strip("|").split("|")]
        if all(re.fullmatch(r":?-{3,}:?", c.replace(" ", "")) for c in cells):
            continue
        rows.append(cells)
    return rows


def add_table(doc: Document, rows: list[list[str]]) -> None:
    if not rows:
        return
    cols = max(len(r) for r in rows)
    table = doc.add_table(rows=len(rows), cols=cols)
    table.style = "Table Grid"
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = True
    header = rows[0]
    repeat_table_header(table.rows[0])

    for r_idx, row_data in enumerate(rows):
        row = table.rows[r_idx]
        for c_idx in range(cols):
            cell = row.cells[c_idx]
            cell.text = ""
            text = row_data[c_idx] if c_idx < len(row_data) else ""
            paragraphs = cell.paragraphs
            # Split inline numbered steps in a single cell into separate lines.
            if text.count(" ") >= 2 and len(re.findall(r"\d+\.\s", text)) >= 2:
                segments = re.split(r"\s+(?=\d+\.\s)", text)
            else:
                segments = [text]
            for s_idx, segment in enumerate(segments):
                p = paragraphs[0] if s_idx == 0 else cell.add_paragraph()
                p.paragraph_format.space_after = Pt(1)
                p.paragraph_format.space_before = Pt(1)
                p.paragraph_format.line_spacing = 1.22
                if r_idx == 0:
                    add_inline(p, segment.strip(), size=TABLE_SIZE, color=WHITE, base_bold=True)
                else:
                    add_inline(p, segment.strip(), size=TABLE_SIZE, color=INK)
            if r_idx == 0:
                shade_cell(cell, TABLE_HEADER_FILL)
            elif r_idx % 2 == 0:
                shade_cell(cell, TABLE_ALT_FILL)

    spacer = doc.add_paragraph()
    spacer.paragraph_format.space_after = Pt(2)


def set_document_defaults(doc: Document, title: str) -> None:
    style = doc.styles["Normal"]
    style.font.name = "Calibri"
    style.font.size = Pt(BODY_SIZE)
    rpr = style.element.get_or_add_rPr()
    rfonts = rpr.rFonts
    if rfonts is None:
        rfonts = OxmlElement("w:rFonts")
        rpr.insert(0, rfonts)
    rfonts.set(qn("w:eastAsia"), "宋体")
    style.paragraph_format.space_after = Pt(4)
    style.paragraph_format.line_spacing = 1.35

    props = doc.core_properties
    props.title = title
    props.author = "肖恩"
    props.subject = "软件测试入门手册 · 资料中心模板"
    props.comments = "来源：https://qatest.seanwalter.cn/resources/"


def set_page_layout(doc: Document, landscape: bool) -> None:
    section = doc.sections[0]
    section.orientation = WD_ORIENT.LANDSCAPE if landscape else WD_ORIENT.PORTRAIT
    width, height = Cm(29.7), Cm(21.0)
    if not landscape:
        width, height = height, width
    section.page_width = width
    section.page_height = height
    section.top_margin = Cm(1.8)
    section.bottom_margin = Cm(1.8)
    section.left_margin = Cm(1.8)
    section.right_margin = Cm(1.8)

    footer = section.footer
    p = footer.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    run = p.add_run("软件测试入门手册 · 资料中心 · qatest.seanwalter.cn  ｜  第 ")
    set_run_font(run, size=8, color=MUTED)
    add_page_field(p)
    tail = p.add_run(" 页")
    set_run_font(tail, size=8, color=MUTED)


def build_docx(md_path: Path, out_path: Path, title: str) -> None:
    # The only fenced block in these templates is a Markdown example; render its
    # inner headings, lists, and tables as normal template content.
    lines = [
        line
        for line in md_path.read_text(encoding="utf-8").splitlines()
        if not line.strip().startswith("```")
    ]
    table_lines = [ln for ln in lines if ln.strip().startswith("|")]
    max_cols = 0
    for ln in table_lines:
        cells = [c.strip() for c in ln.strip().strip("|").split("|")]
        max_cols = max(max_cols, len(cells))

    doc = Document()
    set_document_defaults(doc, title)
    set_page_layout(doc, landscape=max_cols >= 6)

    i = 0
    while i < len(lines):
        line = lines[i].rstrip()
        stripped = line.strip()

        if not stripped or stripped == "---":
            i += 1
            continue

        heading_match = re.match(r"^(#{1,4})\s+(.*)$", stripped)
        if heading_match:
            add_heading(doc, heading_match.group(2), len(heading_match.group(1)))
            i += 1
            continue

        if stripped.startswith("|") and i + 1 < len(lines):
            block = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                block.append(lines[i])
                i += 1
            rows = parse_table(block)
            add_table(doc, rows)
            continue

        if stripped.startswith(">"):
            quote_lines = []
            while i < len(lines) and lines[i].strip().startswith(">"):
                quote_lines.append(re.sub(r"^>\s?", "", lines[i].strip()))
                i += 1
            for q in quote_lines:
                if q.strip():
                    add_quote(doc, q)
            continue

        if re.match(r"^[-*]\s+", stripped):
            add_bullet(doc, re.sub(r"^[-*]\s+", "", stripped))
            i += 1
            continue

        if re.match(r"^\d+\.\s+", stripped):
            add_numbered(doc, stripped)
            i += 1
            continue

        add_body_paragraph(doc, stripped)
        i += 1

    out_path.parent.mkdir(parents=True, exist_ok=True)
    doc.save(out_path)


def main() -> None:
    for md_name, docx_name, title in TEMPLATES:
        md_path = OUT_DIR / md_name
        out_path = OUT_DIR / docx_name
        build_docx(md_path, out_path, title)
        # Re-open to verify the package is readable.
        doc = Document(out_path)
        text_parts = [p.text for p in doc.paragraphs]
        for table in doc.tables:
            for row in table.rows:
                for cell in row.cells:
                    text_parts.extend(p.text for p in cell.paragraphs)
        text = "\n".join(text_parts)
        assert "**" not in text and "`" not in text, f"Unconverted inline markdown in {docx_name}"
        print(f"Built {out_path.relative_to(ROOT)}: {len(doc.paragraphs)} paragraphs, {len(doc.tables)} tables")


if __name__ == "__main__":
    main()
