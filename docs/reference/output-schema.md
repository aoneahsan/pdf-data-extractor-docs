---
title: Output schema
description: The full shape of the JSON document pdf-data-extractor produces — file, document, and pages blocks, plus the optional patterns rollup.
sidebar_position: 4
keywords: [pdf extraction json schema, pdf data extractor output, pdf json structure]
---

# Output schema

**For the `fast` and `full` engines, the result is one JSON object with three top-level blocks: `file`, `document`, and `pages`.** When patterns are enabled, a `patterns` rollup is added to `document` and per-page `patterns` / `match_count` fields appear on each page. The `docling` engine returns a different shape (`{ file, docling_document }`).

## Top-level shape

```json
{
  "file":     { "...": "metadata about the input file" },
  "document": { "...": "document-level data + statistics" },
  "pages":    [ { "...": "one record per processed page" } ]
}
```

## `file`

```json
{
  "path": "/abs/path/report.pdf",
  "name": "report.pdf",
  "size_bytes": 482190,
  "sha256": "…",
  "modified_at": "2026-06-20T10:11:12+00:00",
  "extracted_at": "2026-06-23T09:00:00+00:00",
  "extractor": { "name": "pdf-data-extractor", "version": "2.1.0", "engine": "fast" }
}
```

## `document`

```json
{
  "page_count": 12,
  "pages_processed": 12,
  "is_encrypted": false,
  "metadata": {
    "title": "...", "author": "...", "subject": "...", "keywords": "...",
    "creator": "...", "producer": "...",
    "creation_date": "2026-01-01T00:00:00", "modification_date": "2026-01-02T00:00:00",
    "pdf_format": "PDF 1.7", "encryption": null
  },
  "outline": [ { "level": 1, "title": "Intro", "page": 1 } ],
  "form_fields": [
    { "name": "fullName", "field_type": "/Tx", "value": "Jane",
      "default_value": null, "alt_name": null, "flags": null }
  ],
  "signatures": [
    { "field_name": "Signature1", "signed": true, "signer": "Jane",
      "reason": "Approval", "signing_date": "2026-01-02T00:00:00" }
  ],
  "embedded_files": [
    { "index": 0, "name": "attachment.csv", "size_bytes": 1024, "checksum": "…" }
  ],
  "statistics": {
    "total_characters": 18342, "total_words": 3120, "total_tables": 4,
    "total_images": 7, "total_links": 11, "total_annotations": 2,
    "total_pattern_matches": 0,
    "ocr_available": false, "ocr_pages": [], "ocr_pages_attempted": [],
    "is_likely_scanned": false, "elapsed_seconds": 1.84,
    "table_engine": "pymupdf", "batch_count": 2, "batch_size": 10,
    "patterns_only": false
  }
}
```

When patterns are enabled, `document` also includes:

```json
"patterns": {
  "email": { "total_matches": 3, "unique_values": ["a@x.com", "b@y.com"], "unique_count": 2 }
}
```

## `pages[]`

Each processed page:

```json
{
  "page_number": 1,
  "size": { "width": 595.0, "height": 842.0, "rotation": 0 },
  "text": "…full page text…",
  "char_count": 1820,
  "word_count": 305,
  "blocks": [ { "bbox": [72, 70, 523, 96], "type": "text", "text": "Heading" } ],
  "tables": [ { "index": 0, "rows": 5, "columns": 3, "bbox": [..], "data": [["A","B","C"]] } ],
  "images": [ { "index": 0, "xref": 12, "width": 800, "height": 600, "colorspace": "DeviceRGB" } ],
  "links":  [ { "kind": 2, "uri": "https://acme.com", "bbox": [..] } ],
  "annotations": [ { "type": "Highlight", "bbox": [..], "content": "note" } ],
  "ocr_used": false
}
```

Conditional per-page fields:

| Field | Appears when |
|---|---|
| `text_with_layout` | `--layout` is on (and not `--patterns-only`). |
| `patterns` | patterns are enabled — matches grouped by name. |
| `match_count` | patterns are enabled — number of matches on the page. |
| `images[].data_base64` | `--extract-images`. |
| `images[].saved_to` | `--image-dir` is set. |

In `--patterns-only` mode, the heavy per-page fields (`blocks`, `tables`, `images`, `links`, `annotations`) are present but empty, since that mode only runs text + pattern matching.

## Split output

When you split the output, each part file carries a `_part` block and a sibling `<base>.index.json` lists all parts. See [Splitting large outputs](../guides/splitting-large-outputs.md).

## Docling engine

`--engine docling` returns the raw Docling export instead of the page-level shape:

```json
{
  "file": { "...": "same file block, engine = docling" },
  "docling_document": { "...": "IBM Docling's exported document dict" }
}
```
