---
title: FAQ
description: Frequently asked questions about pdf-data-extractor — what it does, its limits, OCR, performance, privacy, and troubleshooting.
sidebar_position: 1
keywords: [pdf-data-extractor faq, pdf extraction questions, pdf to json help]
---

# FAQ

## What does pdf-data-extractor do?

It extracts text, tables, images, links, annotations, form fields, the outline, metadata, embedded files, signature info, and regex pattern matches from a PDF and writes the result as JSON, JSONL, or CSV. It is a CLI and a Python library. See the [Introduction](./intro.md).

## Does it edit, merge, or create PDFs?

No. pdf-data-extractor only *reads* PDFs — it is an extractor, not an editor. It does not create, merge, split, rotate, encrypt, or fill PDF forms.

## Does it work offline / send my files anywhere?

It runs entirely on your machine and makes no network calls during extraction. The one exception is the optional `--engine docling`, whose models are downloaded on first use. There is no telemetry.

## Do I need anything besides `pip install`?

For text-based PDFs, no — the base install is self-contained. **OCR** additionally needs the `[ocr]` extra plus the system `tesseract` and `poppler` tools. **Docling** needs the `[docling]` extra. See [Installation](./getting-started/installation.md).

## How do I extract only emails / phone numbers / IDs?

Enable patterns: `--patterns email,phone-intl,cnic-pk`, optionally with `--patterns-only` to skip everything else for speed. There are 23 built-in patterns; see the [Pattern library](./reference/patterns.md).

## Why did my scanned PDF return empty text?

Most likely OCR isn't installed. Install the `[ocr]` extra and the system Tesseract + Poppler binaries, then re-run — OCR runs automatically on pages with little text. See the [OCR guide](./guides/ocr.md).

## A table extracted incorrectly. What can I do?

Table detection is heuristic. Try the other backend (`--table-engine pdfplumber` or `--engine full`), or `--no-tables` if you only need text. Borderless or visually-complex tables are the hardest case.

## My run was interrupted. Did I lose everything?

No. Pages are processed in cached batches, so re-running the exact same command resumes at the first unfinished batch. Interrupting with `Ctrl-C` exits with code `130` and keeps the completed batches. See [Resumable batching](./guides/resumable-batching.md).

## How do I handle a huge PDF whose JSON would be enormous?

Use output splitting (`--split-mb`, `--split-lines`, `--split-pages`) to roll the result into capped part files, and/or `--format jsonl` to stream records. See [Splitting large outputs](./guides/splitting-large-outputs.md).

## How do I open an encrypted PDF?

Pass `--password YOURPASSWORD`. Without it, an encrypted PDF exits with code `3`.

## Can I limit which pages are processed?

Yes — `--max-pages N` for the first N pages, or `--pages "1-5,10,20-25"` for specific pages/ranges (`--pages` overrides `--max-pages`).

## Is it accurate for every PDF?

It is robust across most real-world PDFs, but PDF is a complicated format: unusual encodings, malformed structures, or image-only content can degrade results. A soft per-page timeout (`--page-timeout`, default 30s) keeps one pathological page from stalling the whole run. When in doubt, compare `--engine fast` and `--engine full`.

## What Python versions are supported?

Python 3.10 through 3.13.

## Where can I report a bug or request a feature?

On the [GitHub repository](https://github.com/aoneahsan/pdf-data-extractor/issues). Security issues: see the [security contact](pathname:///.well-known/security.txt).
