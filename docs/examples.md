---
title: Examples
description: Copy-paste recipes for common pdf-data-extractor jobs — full extraction, PII sweeps, CSV exports, big resumable runs, and OCR.
sidebar_position: 1
keywords: [pdf extraction examples, extract emails from pdf, pdf to csv, pdf to json examples]
---

# Examples

**Real, copy-paste recipes for common jobs.** Every command uses only flags that exist in the tool — see the [CLI reference](./reference/cli.md) for the full list.

## Everything to JSON

```bash
pdf-data-extractor report.pdf -o report.json
```

## Sweep a document set for PII

Pull only emails, phones, and Pakistani CNICs from a scanned ID dump, fast:

```bash
pdf-data-extractor id-dump.pdf \
  --patterns email,phone-intl,cnic-pk \
  --patterns-only \
  -o matches.json
```

## Add a custom invoice-number regex on top of the built-ins

```bash
pdf-data-extractor invoices.pdf \
  --patterns email,phone-intl \
  --pattern invoice='INV-\d{6}' \
  -o out.json
```

## Export matches to a spreadsheet (CSV)

```bash
pdf-data-extractor contacts.pdf --patterns email,phone-us \
  --format csv -o contacts.csv
# columns: page,pattern,value,start,end
```

## Stream pages as JSONL

```bash
pdf-data-extractor book.pdf --format jsonl -o book.jsonl       # one page per line
pdf-data-extractor book.pdf --patterns all \
  --format jsonl --jsonl-mode matches -o matches.jsonl         # one match per line
```

## A 50,000-page archive: split output, resumable

```bash
pdf-data-extractor archive.pdf \
  --patterns email,phone-intl \
  --split-mb 25 \
  -o archive.json
# → archive.part-0001.json … + archive.index.json
# interrupt with Ctrl-C and re-run the same command to resume
```

## Multilingual scanned PDF with OCR

```bash
pdf-data-extractor scanned.pdf --ocr-lang eng+ara -o out.json
```

## Just a page range, with tables off

```bash
pdf-data-extractor big.pdf --pages 1-5,10,20-25 --no-tables -o slice.json
```

## Save embedded images to a folder

```bash
pdf-data-extractor brochure.pdf --image-dir ./images -o out.json
```

## Use it from Python

```python
from pdf_data_extractor import extract_pdf, compile_patterns

patterns = compile_patterns(use=["email", "phone-intl"], custom={"invoice": r"INV-\d{6}"})
result = extract_pdf("invoices.pdf", patterns=patterns, patterns_only=True)

print(result["document"]["patterns"]["email"]["unique_values"])
```

## Pipe JSON through jq

```bash
pdf-data-extractor report.pdf | jq '.document.statistics'
pdf-data-extractor report.pdf --patterns email | jq '.document.patterns.email.unique_values'
```

More: the [Pattern extraction guide](./guides/pattern-extraction.md), [Output formats](./guides/output-formats.md), and the [Library API](./reference/library-api.md).
