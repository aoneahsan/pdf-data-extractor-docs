---
title: Introduction
description: pdf-data-extractor is a Python CLI and library that extracts text, tables, images, links, forms, signatures, metadata, and regex matches from any PDF as JSON, JSONL, or CSV.
sidebar_position: 1
keywords: [pdf data extractor, extract data from pdf, pdf to json, pdf to csv, python pdf parser, pdf table extraction, pdf regex]
---

# pdf-data-extractor

**pdf-data-extractor is a Python command-line tool and importable library that extracts text, tables, images, links, annotations, form fields, the outline (table of contents), metadata, embedded file attachments, digital-signature information, and structured regex matches from any PDF, and writes the result as JSON, JSONL, or CSV.** It runs entirely on your own machine, processes pages in resumable batches, and can fall back to OCR on image-only (scanned) pages.

It is MIT-licensed and written by [Ahsan Mahmood](https://aoneahsan.com). The source lives at [github.com/aoneahsan/pdf-data-extractor](https://github.com/aoneahsan/pdf-data-extractor).

## What it pulls out of a PDF

| Category | Detail |
|---|---|
| **Text** | Per-page plain text, plus optional layout-preserving text and structured paragraph "blocks" with bounding boxes. |
| **Tables** | Detected tables with rows, columns, bounding box, and the full cell grid. PyMuPDF or pdfplumber backend. |
| **Images** | Per-page image metadata (size, colorspace, format); optionally save image files or embed them as base64. |
| **Links** | Hyperlinks (URI + internal page jumps) with bounding boxes. |
| **Annotations** | Highlights, notes, stamps, ink, and 20+ other annotation types with their content. |
| **Form fields** | AcroForm field names, types, values, defaults, and flags. |
| **Signatures** | Digital-signature field info: signer, reason, location, signing date, subfilter. |
| **Outline** | The document's bookmark tree (table of contents) with level, title, and target page. |
| **Metadata** | Title, author, subject, keywords, creator, producer, creation/modification dates, PDF format, encryption. |
| **Embedded files** | File attachments stored inside the PDF (name, size, checksum, dates). |
| **Pattern matches** | Emails, phones, URLs, CNICs, IBANs, credit cards, and 17 more built-in patterns — plus any custom regex you supply. |

## Who it's for

- **Data engineers** turning archives of PDFs into structured records.
- **Compliance / data-protection teams** sweeping document sets for PII (emails, phone numbers, national IDs, card numbers) with the `--patterns` library.
- **Developers** who want a small, dependency-light library call — `extract_pdf("file.pdf")` — instead of stitching together PyMuPDF, pypdf, and pdfplumber by hand.
- **Anyone** who needs a reliable, scriptable "PDF → JSON / CSV" command that handles big files without running out of memory.

## How it fits together

```mermaid
flowchart LR
  A[PDF file] --> B{Engine}
  B -->|fast| C[PyMuPDF]
  B -->|full| D[PyMuPDF + pdfplumber]
  B -->|docling| E[IBM Docling]
  C --> F[Batched, resumable<br/>page extraction]
  D --> F
  F --> G[Optional OCR<br/>on image pages]
  G --> H[Pattern matching]
  H --> I{Output}
  I --> J[JSON]
  I --> K[JSONL]
  I --> L[CSV]
```

You pick an **engine** (`fast`, `full`, or `docling`), optionally enable **patterns** and **OCR**, and choose an **output format**. Long documents are split into cached **batches** so the run is resumable, and the output itself can be split into capped part files for very large results.

## Honest scope

- pdf-data-extractor **reads** PDFs. It does not create, merge, split, encrypt, or fill PDFs — it is an extractor, not an editor.
- Table detection is heuristic (PyMuPDF / pdfplumber); complex or borderless tables may extract imperfectly. Try the other table engine or `--engine full` when results look off.
- OCR quality depends on the page image and on a working system Tesseract + Poppler install (an optional extra).
- The built-in patterns are pragmatic regexes with sanity validators (Luhn for cards, mod-97 for IBANs), not a guarantee that every match is a real, in-use identifier.

Next: [install it](./getting-started/installation.md), then run the [quick start](./getting-started/quick-start.md).
