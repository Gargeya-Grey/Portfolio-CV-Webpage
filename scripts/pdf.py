#!/usr/bin/env python3
"""Turns the browser's print of the CV into the file that the page offers.

    python scripts/pdf.py from-poster.pdf          writes public/Gargeya-Sharma-CV.pdf
    python scripts/pdf.py --text some.pdf          prints its text in file order, as a plain parser reads it
    python scripts/pdf.py --look some.pdf          prints pages, colours, smallest letters, tags and metadata as JSON

`node .agents/skills/verify-cv/check.mjs <folder>` makes from-poster.pdf, and fails while the offered
file has other words than the page. Needs: pip install pymupdf.
"""
import json
import sys
from pathlib import Path

import pymupdf

OUT = Path(__file__).parents[1] / "public" / "Gargeya-Sharma-CV.pdf"

if sys.argv[1] == "--text":
    sys.stdout.reconfigure(encoding="utf8")
    with pymupdf.open(sys.argv[2]) as pdf:
        print("\n".join(page.get_text() for page in pdf))
elif sys.argv[1] == "--look":
    with pymupdf.open(sys.argv[2]) as pdf:
        spans = [s for page in pdf for b in page.get_text("dict")["blocks"] for line in b.get("lines", []) for s in line["spans"] if s["text"].strip()]
        print(json.dumps({
            "pages": len(pdf),
            "colours": sorted({f"{s['color']:06x}" for s in spans}),
            "smallest": min(s["size"] for s in spans),
            "clear": sum(s.get("alpha", 255) < 255 for s in spans),
            "images": sum(len(page.get_images()) for page in pdf),
            "tagged": pdf.xref_get_key(pdf.pdf_catalog(), "StructTreeRoot")[0] != "null",
            **{key: pdf.metadata[key] for key in ("title", "author", "subject", "keywords")},
        }))
else:
    with pymupdf.open(sys.argv[1]) as pdf:
        pdf.set_metadata({
            **pdf.metadata,
            "title": "Gargeya Sharma, AI Engineer and Founder: CV",
            "author": "Gargeya Sharma",
            "subject": "CV of Gargeya Sharma, AI engineer, founder and AI solution architect",
            "keywords": "AI engineer, large language models, AI agents, multi-agent systems, LLM evaluation, machine learning, Python",
            "creator": "cv.sgargeya.com",
        })
        pdf.save(OUT, garbage=3, deflate=True)
    print(OUT, OUT.stat().st_size, "bytes")
