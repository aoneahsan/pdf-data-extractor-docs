---
title: OCR for scanned PDFs
description: How pdf-data-extractor uses Tesseract OCR to recover text from image-only PDF pages, with auto / forced / off modes, languages, DPI, and thresholds.
sidebar_position: 5
keywords: [pdf ocr, scanned pdf to text, tesseract pdf, ocr image pdf, multilingual pdf ocr]
---

# OCR for scanned PDFs

**When a page has little or no extractable text — typically a scanned or image-only page — pdf-data-extractor can render it to an image and run Tesseract OCR to recover the text.** OCR is automatic by default and can be forced on, turned off, or tuned.

OCR needs the `[ocr]` extra plus the system **Tesseract** and **Poppler** tools — see [Installation → System dependencies](../getting-started/installation.md#system-dependencies-ocr-only). Without them, text-based PDFs still extract fine; image-only pages just come back with empty text and a one-line notice.

## OCR modes

```bash
# auto (default): OCR only pages with little/no text
pdf-data-extractor scanned.pdf -o out.json

# force OCR on every page
pdf-data-extractor scanned.pdf --ocr-all -o out.json

# disable OCR entirely
pdf-data-extractor scanned.pdf --no-ocr -o out.json
```

| Mode | When OCR runs |
|---|---|
| `auto` (default) | On any page whose extracted text is shorter than `--ocr-threshold` characters. |
| `--ocr-all` | On every processed page, regardless of existing text. |
| `--no-ocr` | Never. |

In `auto` mode, OCR text *replaces* empty text; if a page already has some text, the OCR result is appended under an `[OCR]` marker so you keep both. In `--ocr-all` mode the OCR text is used directly.

## Languages

```bash
# single language (default: English)
pdf-data-extractor scanned.pdf --ocr-lang eng -o out.json

# multiple languages
pdf-data-extractor scanned.pdf --ocr-lang eng+ara -o out.json
```

`--ocr-lang` is passed straight to Tesseract, so any installed language pack works (e.g. install `tesseract-ocr-ara` for Arabic). Combine with `+`.

## Tuning

| Flag | Default | What it does |
|---|---|---|
| `--ocr-threshold N` | `40` | Auto-OCR a page when its extracted text is shorter than `N` characters. |
| `--ocr-dpi N` | `300` | Resolution at which pages are rendered before OCR. Higher = slower but often more accurate. |
| `--ocr-batch-size N` | `20` | Pages per `pdf2image` render batch (the PDF is parsed once per batch, not per page). |

## How it stays fast

Rather than re-parsing the whole PDF once per page, pdf-data-extractor groups the pages that need OCR into contiguous runs and renders each run in batches with Poppler. Each rendered image is OCR'd and then released to keep memory flat. The document statistics include `ocr_pages` (pages where OCR contributed text), `ocr_pages_attempted`, and an `is_likely_scanned` heuristic.

## FAQ

**My scanned PDF returned empty text — why?**
Most likely the `[ocr]` extra or the system Tesseract/Poppler binaries aren't installed. The log prints a one-line warning when pages need OCR but the tools are missing. Install them (see Installation) and re-run.

**OCR is slow.**
OCR renders and recognizes every qualifying page — it is inherently heavier than text extraction. Lower `--ocr-dpi` (e.g. 200) for speed, raise it for accuracy, and combine with `--patterns-only` if you only need matches.

**Can I OCR only some pages?**
Yes — combine OCR with `--pages 1-5,10` or `--max-pages N` to limit which pages are processed at all.
