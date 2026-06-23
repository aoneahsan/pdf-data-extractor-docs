---
title: Output formats
description: Choose between JSON, JSONL (pages or matches mode), and CSV output, and learn when each format is the right one.
sidebar_position: 2
keywords: [pdf to json, pdf to jsonl, pdf to csv, pdf extraction output format]
---

# Output formats

**pdf-data-extractor writes results in one of three formats — `json`, `jsonl`, or `csv` — selected with `--format` (default `json`).** With no `-o/--output`, the result is written to stdout; with `-o`, it is written atomically to that file.

## JSON (default)

```bash
pdf-data-extractor file.pdf --format json -o out.json
```

A single nested document: `{ file, document, pages, ... }`. This is the richest format — it includes everything (metadata, outline, forms, signatures, statistics, and every per-page field). Control indentation with `--indent` (`--indent 0` for compact, default `2`).

Use JSON when you want the complete structured result for one document.

## JSONL (one record per line)

```bash
# one page per line (default)
pdf-data-extractor file.pdf --format jsonl -o out.jsonl

# one pattern match per line
pdf-data-extractor file.pdf --patterns all --format jsonl --jsonl-mode matches -o out.jsonl
```

JSONL emits one JSON object per line, which is ideal for streaming into data pipelines, line-oriented tools, or bulk loaders. The first line is always a `_record: "document"` header carrying the file + document metadata. Then:

| `--jsonl-mode` | Each subsequent line is | Requires |
|---|---|---|
| `pages` (default) | one page record (`_record: "page"`) | — |
| `matches` | one pattern match (`_record: "match"`) with its `page_number` | `--patterns` |

Use JSONL when the result is large or you want to process records one at a time.

## CSV (pattern matches only)

```bash
pdf-data-extractor file.pdf --patterns email,phone-us --format csv -o out.csv
```

CSV is a flat table of pattern matches with the columns:

```
page,pattern,value,start,end
```

CSV **requires `--patterns`** — without patterns there are no rows to write, and the tool exits with an error explaining this. If patterns are enabled but nothing matched, you get a header-only file and a warning.

Use CSV when you only want the extracted identifiers in a spreadsheet-friendly form.

## Choosing a format

| You want… | Use |
|---|---|
| The complete structured document | `json` |
| A streamable record-per-page feed | `jsonl` (pages) |
| A streamable record-per-match feed | `jsonl` (matches) |
| Just the matched identifiers in a table | `csv` |

## Atomic writes

Every file is written atomically: the data goes to a temporary file in the same directory and is then `os.replace`d into place. A crash mid-write never leaves a half-written output file. This applies to single files, part files, and the split index.

## Related

- [Splitting large outputs](./splitting-large-outputs.md) — roll any format into capped part files.
- [Output schema](../reference/output-schema.md) — the full JSON document shape.
