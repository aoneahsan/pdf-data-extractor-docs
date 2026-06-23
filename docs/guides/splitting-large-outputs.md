---
title: Splitting large outputs
description: Roll big extraction results into multiple capped part files with --split-mb, --split-lines, and --split-pages, plus the generated .index.json.
sidebar_position: 3
keywords: [split large pdf json, pdf extraction part files, split jsonl by size]
---

# Splitting large outputs

**When a single output file would be unwieldy, pdf-data-extractor can roll the result across multiple part files, capping each part by size, line count, or page count.** Splitting is opt-in and requires `-o/--output` (you cannot split stdout).

## The three caps

| Flag | Meaning | Applies to |
|---|---|---|
| `--split-mb N` | Start a new part when the current part exceeds `N` megabytes. | all formats |
| `--split-lines N` | Roll after `N` lines. | `jsonl`, `csv` |
| `--split-pages N` | Pack `N` pages per part. | `json`, `jsonl` (pages mode) |

You can combine any of them. The writer rolls on **whichever applicable cap fires first**, so every part stays under every cap that is meaningful for the chosen format.

```bash
# 4 MB OR 5,000 lines, whichever hits first (a common JSONL case)
pdf-data-extractor big.pdf --format jsonl --split-mb 4 --split-lines 5000 -o big.jsonl

# each JSON part under 10 MB AND at most 500 pages
pdf-data-extractor big.pdf --split-mb 10 --split-pages 500 -o big.json

# all three caps on a huge JSONL run
pdf-data-extractor big.pdf --format jsonl --split-mb 8 --split-lines 100000 --split-pages 1000 -o big.jsonl
```

### Caps that don't apply are ignored (with a warning)

A cap that doesn't make sense for the format is accepted but ignored, with a one-line warning at startup:

- `--split-lines` is ignored for `--format json` (JSON is one nested document, not a line stream).
- `--split-pages` is ignored for `--format csv` (CSV holds match rows, not page records) and for `--jsonl-mode matches`.

If you pass *only* an inapplicable cap, you simply get a single un-split output rather than a one-part split.

## Output layout

Given `-o out.json` with splitting on, you get:

```
out.part-0001.json
out.part-0002.json
out.part-0003.json
out.index.json
```

Each part is self-locatable: JSON parts carry a `_part` block (index, total, page range, page count). The **`out.index.json`** lists every part with its page range / line count / byte size, plus a copy of the document-level metadata, so you can navigate the parts without re-opening them all.

```json title="out.index.json (shape)"
{
  "schema": "pdf-data-extractor.index/1",
  "format": "json",
  "base_name": "out.json",
  "part_count": 3,
  "parts": [
    { "part": "out.part-0001.json", "index": 1, "page_start": 1, "page_end": 500, "page_count": 500, "bytes": 9830400 }
  ],
  "file": { "...": "..." },
  "document": { "...": "..." }
}
```

## Notes

- Byte caps (`--split-mb`) are an approximate budget, not an exact byte ceiling — the writer estimates each record's size as it goes, so a part lands just under the cap rather than exactly on it.
- A part is never left empty: if the last buffered content is empty, its temp file is removed instead of being committed.
- All part files and the index are written atomically (temp file + `os.replace`).
