#!/usr/bin/env python3
"""Generate blank, fillable Word (.docx) resume templates.

Reads scripts/.resume-templates.json (written by scripts/build-resume-templates.mjs)
and writes public/resources/<id>.docx for every resume template.

Usage:
    npm run build:resumes
    # or: node scripts/build-resume-templates.mjs && python scripts/build-resume-docx.py

Requires: python-docx
"""
from __future__ import annotations

import json
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "public" / "resources"
MANIFEST = ROOT / "scripts" / ".resume-templates.json"

INK = RGBColor(0x1F, 0x29, 0x37)
MUTED = RGBColor(0x6B, 0x72, 0x80)
PLACEHOLDER = RGBColor(0x9A, 0x34, 0x12)

BODY_FONT = "微软雅黑"
LATIN_FONT = "Calibri"


def accent_rgb(hex_color: str) -> RGBColor:
    value = hex_color.lstrip("#")
    return RGBColor(int(value[0:2], 16), int(value[2:4], 16), int(value[4:6], 16))


def set_font(run, *, size: float | None = None, bold: bool | None = None,
             color: RGBColor | None = None, east: str = BODY_FONT, latin: str = LATIN_FONT) -> None:
    run.font.name = latin
    rpr = run._element.get_or_add_rPr()
    rfonts = rpr.rFonts
    if rfonts is None:
        rfonts = OxmlElement("w:rFonts")
        rpr.insert(0, rfonts)
    rfonts.set(qn("w:ascii"), latin)
    rfonts.set(qn("w:hAnsi"), latin)
    rfonts.set(qn("w:eastAsia"), east)
    if size is not None:
        run.font.size = Pt(size)
    if bold is not None:
        run.bold = bold
    if color is not None:
        run.font.color.rgb = color


def add_bottom_border(paragraph, hex_color: str, size: int = 8) -> None:
    ppr = paragraph._p.get_or_add_pPr()
    pbdr = OxmlElement("w:pBdr")
    bottom = OxmlElement("w:bottom")
    bottom.set(qn("w:val"), "single")
    bottom.set(qn("w:sz"), str(size))
    bottom.set(qn("w:space"), "2")
    bottom.set(qn("w:color"), hex_color.lstrip("#"))
    pbdr.append(bottom)
    ppr.append(pbdr)


def add_text(paragraph, text: str, *, size: float, color: RGBColor = INK, bold: bool = False) -> None:
    """Add text; `<...>` placeholders are rendered in the placeholder color."""
    import re

    parts = re.split(r"(<[^<>]+>)", text)
    for part in parts:
        if not part:
            continue
        run = paragraph.add_run(part)
        if part.startswith("<") and part.endswith(">"):
            set_font(run, size=size, bold=bold, color=PLACEHOLDER)
        else:
            set_font(run, size=size, bold=bold, color=color)


def add_heading(doc: Document, label: str, accent_hex: str, accent: RGBColor) -> None:
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(9)
    p.paragraph_format.space_after = Pt(3)
    p.paragraph_format.keep_with_next = True
    run = p.add_run(label)
    set_font(run, size=11.5, bold=True, color=accent)
    add_bottom_border(p, accent_hex, 6)


def add_entry_title(doc: Document, text: str) -> None:
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(4)
    p.paragraph_format.space_after = Pt(1)
    p.paragraph_format.keep_with_next = True
    add_text(p, text, size=10.5, color=INK, bold=True)


def add_bullet(doc: Document, text: str) -> None:
    p = doc.add_paragraph(style="List Bullet")
    p.paragraph_format.space_after = Pt(1)
    p.paragraph_format.line_spacing = 1.25
    add_text(p, text, size=10)


def add_paragraph(doc: Document, text: str) -> None:
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(3)
    p.paragraph_format.line_spacing = 1.3
    add_text(p, text, size=10)


SECTION_PLACEHOLDERS_EN = {
    "education": {
        "entries": [
            {
                "title": "20XX.09 – 20XX.06　<University>　<Major> · <Degree>",
                "bullets": [
                    "Relevant coursework: <3–5 courses related to testing>",
                    "GPA / ranking: <include only if verifiable, otherwise delete this line>",
                    "<Course project or thesis related to testing>",
                ],
            }
        ]
    },
    "work": {
        "entries": [
            {
                "title": "20XX.XX – 20XX.XX　<Company / Organization>　<Role>",
                "bullets": [
                    "<Action + method or tool + result or evidence>",
                    "<Another responsibility or achievement related to quality>",
                ],
            }
        ]
    },
    "projects": {
        "entries": [
            {
                "title": "20XX.XX – 20XX.XX　<Project name>　<Your role>",
                "bullets": [
                    "Context & goal: <one line on the problem the project solves>",
                    "My work: <design / execution / automation / analysis; state your scope>",
                    "Result & link: <verifiable output or link; mark practice projects as practice>",
                ],
            }
        ]
    },
    "skills": {
        "bullets": [
            "Testing: <test design methods you can explain>",
            "Tools: <Postman / Charles / MySQL / Git / Linux>",
            "Programming & automation: <Python / Pytest / Playwright, by real level>",
            "Other: <tailor to the job description; do not list unused tools>",
        ]
    },
    "awards": {
        "bullets": [
            "<Certifications / scholarships / awards, with year>",
            "<Keep 1–3 relevant items>",
        ]
    },
    "selfEval": {
        "paragraph": "<2–3 sentences: who you are, evidence matching the role, and your direction>",
    },
}


SECTION_PLACEHOLDERS = {
    "education": {
        "entries": [
            {
                "title": "20XX.09 – 20XX.06　<学校名称>　<专业> · <学历>",
                "bullets": [
                    "主修课程：<与测试相关的 3–5 门课程>",
                    "成绩 / 排名：<有依据再写，否则删除本行>",
                    "<与测试相关的课程项目或毕业设计>",
                ],
            }
        ]
    },
    "work": {
        "entries": [
            {
                "title": "20XX.XX – 20XX.XX　<公司 / 组织>　<岗位>",
                "bullets": [
                    "<做了什么 + 使用的方法或工具 + 结果或证据>",
                    "<再写一条与测试或质量相关的职责或成果>",
                ],
            }
        ]
    },
    "projects": {
        "entries": [
            {
                "title": "20XX.XX – 20XX.XX　<项目名称>　<你的角色>",
                "bullets": [
                    "背景与目标：<一句话说明项目解决什么问题>",
                    "我的工作：<设计 / 执行 / 自动化 / 定位，写清个人负责范围>",
                    "结果与链接：<可核对的产出或链接；练习项目请注明为练习>",
                ],
            }
        ]
    },
    "skills": {
        "bullets": [
            "测试基础：<等价类、边界值、场景法、缺陷管理等能讲清的方法>",
            "工具：<Postman / Charles / MySQL / Git / Linux 等>",
            "编程与自动化：<Python / Pytest / Playwright 等，按实际掌握程度>",
            "其他：<按目标岗位 JD 补充，不要堆砌未用过的工具>",
        ]
    },
    "awards": {
        "bullets": [
            "<证书 / 奖学金 / 竞赛名次，年份>",
            "<与岗位相关的可删减，保留 1–3 条>",
        ]
    },
    "selfEval": {
        "paragraph": "<2–3 句：你是谁、与目标岗位匹配的证据、希望发展的方向；不写空泛形容词>",
    },
}


def set_page(doc: Document, lang: str = "zh") -> None:
    section = doc.sections[0]
    section.page_width = Cm(21.0)
    section.page_height = Cm(29.7)
    section.top_margin = Cm(1.5)
    section.bottom_margin = Cm(1.4)
    section.left_margin = Cm(1.7)
    section.right_margin = Cm(1.7)

    footer = section.footer
    p = footer.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    if lang == "en":
        footer_text = "QA Handbook · Resume Template · qatest.seanwalter.cn/resume/　｜　Sample data is fictional"
    else:
        footer_text = "软件测试入门手册 · 简历模板 · qatest.seanwalter.cn/resume/　｜　示例数据均为虚构"
    run = p.add_run(footer_text)
    set_font(run, size=7.5, color=MUTED)


def build_docx(tpl: dict) -> Path:
    lang = tpl.get("lang") or "zh"
    placeholders = SECTION_PLACEHOLDERS_EN if lang == "en" else SECTION_PLACEHOLDERS
    accent_hex = tpl.get("accent") or "#1f2937"
    accent = accent_rgb(accent_hex)
    doc = Document()
    set_page(doc, lang)

    props = doc.core_properties
    props.title = tpl["name"]
    props.author = "肖恩"
    props.subject = "软件测试入门手册 · 测试岗简历模板"
    props.comments = "来源：https://qatest.seanwalter.cn/resume/"

    style = doc.styles["Normal"]
    style.font.name = LATIN_FONT
    style.font.size = Pt(10)
    rpr = style.element.get_or_add_rPr()
    rfonts = rpr.rFonts
    if rfonts is None:
        rfonts = OxmlElement("w:rFonts")
        rpr.insert(0, rfonts)
    rfonts.set(qn("w:eastAsia"), BODY_FONT)
    style.paragraph_format.space_after = Pt(3)
    style.paragraph_format.line_spacing = 1.25

    name_p = doc.add_paragraph()
    name_p.paragraph_format.space_after = Pt(2)
    run = name_p.add_run("<Your Name>" if lang == "en" else "<姓名>")
    set_font(run, size=20, bold=True, color=accent)

    target_p = doc.add_paragraph()
    target_p.paragraph_format.space_after = Pt(1)
    if lang == "en":
        add_text(target_p, "Target role: <Role>　｜　<Status / Availability>", size=10, color=INK)
    else:
        add_text(target_p, "求职意向：<目标岗位>　｜　<当前状态 / 可到岗时间>", size=10, color=INK)

    contact_p = doc.add_paragraph()
    contact_p.paragraph_format.space_after = Pt(4)
    if lang == "en":
        add_text(contact_p, "Phone: <Phone>　｜　Email: <Email>　｜　Location: <City>　｜　Links: <GitHub / Portfolio>", size=9.5, color=MUTED)
    else:
        add_text(contact_p, "电话：<手机>　｜　邮箱：<邮箱>　｜　城市：<城市>　｜　链接：<GitHub / 作品集>", size=9.5, color=MUTED)
    add_bottom_border(contact_p, accent_hex, 10)

    note_p = doc.add_paragraph()
    note_p.paragraph_format.space_before = Pt(4)
    note_p.paragraph_format.space_after = Pt(2)
    if lang == "en":
        note_text = "How to use: replace <...> with real information; delete sections you do not have; do not invent experience or numbers."
    else:
        note_text = "使用说明：把 <...> 替换为真实信息；没有的条目直接删除，不要编造经历或数据。"
    note_run = note_p.add_run(note_text)
    set_font(note_run, size=8.5, color=MUTED)

    for section in tpl["sections"]:
        sid = section["id"]
        add_heading(doc, section["label"], accent_hex, accent)
        data = placeholders.get(sid, {})
        for entry in data.get("entries", []):
            add_entry_title(doc, entry["title"])
            for bullet in entry.get("bullets", []):
                add_bullet(doc, bullet)
        for bullet in data.get("bullets", []):
            add_bullet(doc, bullet)
        if "paragraph" in data:
            add_paragraph(doc, data["paragraph"])

    out_path = OUT_DIR / f"{tpl['id']}.docx"
    out_path.parent.mkdir(parents=True, exist_ok=True)
    doc.save(out_path)
    return out_path


def main() -> None:
    if not MANIFEST.exists():
        raise SystemExit("Missing scripts/.resume-templates.json. Run scripts/build-resume-templates.mjs first.")
    templates = json.loads(MANIFEST.read_text(encoding="utf-8"))
    for tpl in templates:
        out_path = build_docx(tpl)
        doc = Document(out_path)
        text = "\n".join(p.text for p in doc.paragraphs)
        assert "**" not in text and "`" not in text, f"Unconverted markdown in {out_path.name}"
        print(f"Built {out_path.relative_to(ROOT)}: {len(doc.paragraphs)} paragraphs")
    print(f"Resume Word templates: {len(templates)} files.")


if __name__ == "__main__":
    main()
