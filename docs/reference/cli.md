---
title: CLI reference
description: Every pdf-data-extractor command-line flag, grouped by area, with its default and meaning, plus exit codes.
sidebar_position: 1
keywords: [pdf-data-extractor cli, pdf extractor flags, command line pdf extraction]
---

# CLI reference

**The same `main()` entry point is bound to four console commands — `pdf-data-extractor`, `pdf-dataextractor`, `pdf-dx`, `pdfdx` — and to `python -m pdf_data_extractor`. They are identical; use whichever you prefer.** This page lists every flag.

```
pdf-data-extractor [PATH] [options]
```

`PATH` is the input PDF. It is optional only when using `--list-patterns`.

## Output

| Flag | Default | Description |
|---|---|---|
| `-o`, `--output PATH` | stdout | Write to this file (`-` = stdout). When splitting, parts are written as `<stem>.part-NNNN<ext>` alongside `<stem>.index.json`. |
| `--format {json,jsonl,csv}` | `json` | Output format. `csv` requires `--patterns`. |
| `--jsonl-mode {pages,matches}` | `pages` | With `--format jsonl`: one record per page, or one per pattern match. |
| `--indent N` | `2` | JSON indent (`0` = compact). |
| `--password PW` | "" | Password for an encrypted PDF. |

## Output splitting

| Flag | Default | Description |
|---|---|---|
| `--split-mb N` | off | Roll to a new part when the current part exceeds `N` MB. |
| `--split-lines N` | off | Roll after `N` lines (jsonl/csv only). |
| `--split-pages N` | off | Pack `N` pages per part (json / jsonl pages-mode only). |

Any combination is accepted; the writer rolls on whichever applicable cap fires first. Splitting requires `-o`. See [Splitting large outputs](../guides/splitting-large-outputs.md).

## Pattern extraction

| Flag | Default | Description |
|---|---|---|
| `--patterns LIST` | off | Comma-separated pattern names, or `all` / `none`. |
| `--pattern NAME=REGEX` | — | Add a custom pattern (repeatable; Python `re` syntax). |
| `--patterns-config PATH` | — | Load pattern selection + custom patterns from a JSON file. |
| `--patterns-only` | off | Skip tables/images/links/annotations/layout; only run pattern matches. Much faster. |
| `--pattern-context N` | `0` | Capture `N` characters of context around each match. |
| `--list-patterns` | — | Print all built-in pattern names and exit. |

See [Pattern extraction](../guides/pattern-extraction.md) and the [Pattern library](./patterns.md).

## Engine + extraction toggles

| Flag | Default | Description |
|---|---|---|
| `--engine {fast,full,docling}` | `fast` | Extraction engine. |
| `--table-engine {auto,pymupdf,pdfplumber,none}` | `auto` | Table backend. |
| `--no-tables` | off | Skip table extraction. |
| `--layout` | off | Include pdfplumber's layout-preserving text per page (slower). |
| `--page-timeout SEC` | `30.0` | Soft per-page timeout (`0` to disable). |

## Batching

| Flag | Default | Description |
|---|---|---|
| `--batch-size N` | `10` | Pages per batch; each finished batch is cached. |
| `--no-batch` | off | Disable batching (one batch for all pages). |
| `--no-resume` | off | Ignore any existing cache and start fresh. |
| `--keep-cache` | off | Keep the cache folder after a successful run. |
| `--cache-dir DIR` | XDG cache | Override the cache root. |

See [Resumable batched extraction](../guides/resumable-batching.md).

## OCR

| Flag | Default | Description |
|---|---|---|
| `--no-ocr` | — | Disable OCR fallback. (Mutually exclusive with `--ocr-all`.) |
| `--ocr-all` | — | Force OCR on every page. (Mutually exclusive with `--no-ocr`.) |
| `--ocr-lang LANG` | `eng` | Tesseract languages, e.g. `eng`, `eng+ara`. |
| `--ocr-threshold N` | `40` | Auto-OCR a page when its text is shorter than `N` characters. |
| `--ocr-dpi N` | `300` | DPI for OCR page rendering. |
| `--ocr-batch-size N` | `20` | Pages per `pdf2image` render batch. |

See [OCR for scanned PDFs](../guides/ocr.md).

## Images and page selection

| Flag | Default | Description |
|---|---|---|
| `--extract-images` | off | Embed image bytes as base64 in the JSON output. |
| `--image-dir DIR` | — | Save extracted images to this directory. |
| `--max-pages N` | — | Only process the first `N` pages. |
| `--pages SPEC` | — | Process specific pages, e.g. `1-5,10,20-25` (overrides `--max-pages`). |

## Logging and chrome

| Flag | Default | Description |
|---|---|---|
| `--progress-every N` | `1` | When `tqdm` isn't available, log every Nth page. |
| `--no-progress-bar` | off | Disable the `tqdm` progress bar. |
| `-q`, `--quiet` | off | Suppress progress logs and the bar. |
| `-v`, `--verbose` | off | Verbose debug logs (re-enables library warnings). |
| `--version` | — | Print the version and exit. |

## Exit codes

| Code | Meaning |
|---|---|
| `0` | Success. |
| `1` | Unexpected error. |
| `2` | Input PDF not found. |
| `3` | Permission / encryption error (wrong or missing `--password`). |
| `4` | Invalid arguments (bad pattern, bad output plan, conflicting flags). |
| `5` | Output write failed. |
| `130` | Interrupted (`Ctrl-C`) — partial batches saved; re-run to resume. |

Full detail: [Exit codes](./exit-codes.md).
