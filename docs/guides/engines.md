---
title: Engines
description: Choose between the fast (PyMuPDF), full (PyMuPDF + pdfplumber), and docling (IBM) extraction engines, plus the table and layout backends.
sidebar_position: 6
keywords: [pymupdf, pdfplumber, docling, pdf extraction engine, pdf table engine]
---

# Engines

**pdf-data-extractor offers three extraction engines, selected with `--engine`. They trade speed for thoroughness, and they pick sensible table/layout backends automatically.**

```bash
pdf-data-extractor file.pdf --engine fast     # default
pdf-data-extractor file.pdf --engine full
pdf-data-extractor file.pdf --engine docling
```

## The three engines

| Engine | Backend | Best for |
|---|---|---|
| `fast` (default) | PyMuPDF for text/tables/images/links, pypdf for form fields & signatures | The common case — quick, accurate text and good table detection. |
| `full` | PyMuPDF **+** pdfplumber tables/layout | Documents where PyMuPDF misses tables; pdfplumber sometimes catches more, at a cost in speed. |
| `docling` | IBM Docling pipeline | Rich semantic JSON from a whole-document model. Heavy first run (downloads models); not batched. |

The `fast` and `full` engines share the same resumable, batched pipeline and produce the same `{ file, document, pages }` shape. The `docling` engine returns a different `{ file, docling_document }` shape (the raw Docling export) and processes the document as a whole rather than in batches.

## Table engine

By default the table backend is chosen from the engine (`pymupdf` for `fast`, `pdfplumber` for `full`), but you can force it:

```bash
pdf-data-extractor file.pdf --table-engine pdfplumber -o out.json
pdf-data-extractor file.pdf --no-tables -o out.json     # skip tables entirely
```

| `--table-engine` | Behaviour |
|---|---|
| `auto` (default) | `pymupdf` when `--engine fast`, `pdfplumber` when `--engine full`. |
| `pymupdf` | Force PyMuPDF table detection. |
| `pdfplumber` | Force pdfplumber table detection (opens the slower pdfplumber document). |
| `none` | Skip table extraction. |

Each detected table reports its `rows`, `columns`, bounding box, and the full cell `data` grid.

## Layout-preserving text

```bash
pdf-data-extractor file.pdf --layout -o out.json
```

`--layout` adds pdfplumber's layout-preserving text per page (`text_with_layout`), which tries to keep the spatial arrangement of the text. It is slower and opens the pdfplumber document, so use it only when column/whitespace structure matters.

## Per-page timeout

```bash
pdf-data-extractor file.pdf --page-timeout 60 -o out.json   # default 30s; 0 disables
```

Heavy operations (text pre-scan, blocks, tables, images, layout) run under a soft per-page timeout. If a single pathological page exceeds it, that operation is skipped (with a warning) and the run continues — one bad page never stalls the whole job.

## Choosing an engine

- Start with **`fast`**. It is the default for a reason: quick and accurate on most PDFs.
- Switch to **`full`** (or `--table-engine pdfplumber`) when tables look wrong or incomplete.
- Reach for **`docling`** only when you specifically want Docling's semantic document model and can afford the model download and longer runtime. Install it with the `[docling]` extra.
