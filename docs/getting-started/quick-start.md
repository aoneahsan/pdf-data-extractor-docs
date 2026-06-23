---
title: Quick Start
description: Extract a full PDF to JSON, pull only the data you want, and write CSV or JSONL — in a handful of commands.
sidebar_position: 2
keywords: [pdf to json, extract emails from pdf, pdf to csv, pdf data extraction example]
---

# Quick Start

**This page gets you from a PDF to structured data in a few commands.** Each example is real and uses only flags that exist in the tool. For the complete flag list see the [CLI reference](../reference/cli.md).

## 1. Everything to JSON

```bash
pdf-data-extractor report.pdf -o report.json
```

This writes one JSON document containing `file`, `document` (metadata, outline, forms, signatures, statistics), and `pages` (per-page text, tables, images, links, annotations). With no `-o`, the JSON is printed to stdout, so you can pipe it:

```bash
pdf-data-extractor report.pdf | jq '.document.metadata.title'
```

## 2. Pull only the data you want

Use the pattern library to extract identifiers. For example, emails, international phone numbers, and Pakistani CNICs:

```bash
pdf-data-extractor id-dump.pdf \
  --patterns email,phone-intl,cnic-pk \
  --patterns-only \
  -o matches.json
```

`--patterns-only` skips tables, images, links, and annotations and only runs the regex matches over the page text — much faster when you just want the data points.

## 3. Add your own pattern

Built-ins and custom patterns combine freely. Here we keep the email/phone built-ins and add an invoice-number regex:

```bash
pdf-data-extractor invoices.pdf \
  --patterns email,phone-intl \
  --pattern invoice='INV-\d{6}' \
  -o out.json
```

`--pattern NAME=REGEX` is repeatable. The regex uses Python `re` syntax; the first `=` separates the name from the pattern.

## 4. Write CSV (pattern matches as a flat table)

```bash
pdf-data-extractor contacts.pdf --patterns email,phone-us \
  --format csv -o contacts.csv
```

CSV output is a flat table of pattern matches with columns `page,pattern,value,start,end`. CSV requires `--patterns` (there is nothing to put in the rows otherwise).

## 5. Write JSONL (one record per line)

```bash
# one page per line (default)
pdf-data-extractor book.pdf --format jsonl -o book.jsonl

# one pattern match per line
pdf-data-extractor book.pdf --patterns all \
  --format jsonl --jsonl-mode matches -o matches.jsonl
```

## 6. A huge, resumable run

```bash
pdf-data-extractor archive.pdf \
  --patterns email,phone-intl \
  --split-mb 25 \
  -o archive.json
```

Pages are extracted in cached batches, so if the job is interrupted you can re-run the exact same command and it resumes at the first unfinished batch. The output is rolled into `archive.part-0001.json`, `archive.part-0002.json`, … each kept under 25 MB, with an `archive.index.json` listing the parts. See [Resumable batching](../guides/resumable-batching.md) and [Splitting large outputs](../guides/splitting-large-outputs.md).

## 7. A scanned (image-only) PDF with OCR

```bash
pdf-data-extractor scanned.pdf --ocr-lang eng+ara -o out.json
```

OCR runs automatically on pages with little or no extractable text (requires the `[ocr]` extra plus system Tesseract + Poppler). Force it on every page with `--ocr-all`, or turn it off with `--no-ocr`. See the [OCR guide](../guides/ocr.md).

## Next steps

- [Pattern extraction guide](../guides/pattern-extraction.md) — the full pattern system.
- [Output formats](../guides/output-formats.md) — JSON vs JSONL vs CSV.
- [CLI reference](../reference/cli.md) — every flag.
- [Library API](../reference/library-api.md) — call it from Python instead of the shell.
