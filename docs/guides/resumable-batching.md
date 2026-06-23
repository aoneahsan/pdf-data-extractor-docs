---
title: Resumable batched extraction
description: How pdf-data-extractor processes pages in cached batches so a long extraction can be interrupted and resumed without redoing finished work.
sidebar_position: 4
keywords: [resumable pdf extraction, batched pdf processing, large pdf extraction, pdf cache]
---

# Resumable batched extraction

**pdf-data-extractor processes pages in fixed-size batches and writes each completed batch to a cache folder, so a long run is resumable: re-running the same command on the same PDF picks up at the first unfinished batch instead of starting over.** This is what makes extracting a 50,000-page archive practical — if it is interrupted, you lose at most one in-progress batch.

## How batching works

```bash
# default: 10 pages per batch
pdf-data-extractor archive.pdf -o out.json

# bigger batches
pdf-data-extractor archive.pdf --batch-size 50 -o out.json

# turn batching off (process everything as one batch)
pdf-data-extractor archive.pdf --no-batch -o out.json
```

Each finished batch is serialized and atomically moved into a `completed/` folder in the cache. A batch only appears there once it is fully written to disk — that move is the "commit". When all batches are present, their pages are merged, sorted, and rolled up into the final result.

## When it resumes vs starts fresh

On startup the tool computes a SHA-256 of the PDF and a signature of your options (engine, OCR settings, patterns, page selection, batch size, …). It resumes only when an existing cache matches **both** the PDF hash and the options signature:

| Situation | Behaviour |
|---|---|
| Same PDF, same options, cache present | **Resume** — skip already-completed batches, redo only the rest. |
| PDF changed (different bytes) | Start fresh (the old cache is discarded). |
| Options changed (e.g. you added a pattern) | Start fresh — the cached results no longer match what you asked for. |
| `--no-resume` | Ignore any existing cache and start fresh. |

A cached batch that is corrupted or doesn't match its expected page range is detected, dropped, and redone automatically.

## Controlling the cache

```bash
# keep the cache after a successful run (default: delete it)
pdf-data-extractor archive.pdf --keep-cache -o out.json

# ignore any existing cache and start clean
pdf-data-extractor archive.pdf --no-resume -o out.json

# put the cache somewhere specific
pdf-data-extractor archive.pdf --cache-dir /tmp/pdfx-cache -o out.json
```

By default the cache root is `$XDG_CACHE_HOME/pdf-data-extractor` (or `~/.cache/pdf-data-extractor`), and the per-PDF cache folder is named from the file stem plus a short hash, e.g. `archive-1a2b3c4d5e6f/`. After a **successful** run the per-PDF cache is removed unless you pass `--keep-cache`.

## Cache layout

```
~/.cache/pdf-data-extractor/archive-1a2b3c4d5e6f/
  manifest.json          # PDF hash, options, batch plan, and doc-level data
  completed/
    batch-0001.json      # one file per finished batch
    batch-0002.json
  temp/                  # in-progress batch (cleared on resume)
```

## Interrupting a run

If you press `Ctrl-C`, the tool exits with code `130` and logs that partial batches were saved — re-run the same command to resume. Any half-written batch in `temp/` is cleared on the next run, so the cache never resumes from a partial file.

## Progress

A `tqdm` progress bar covers all pages and is pre-advanced for already-completed batches on resume. When `tqdm` isn't available or output isn't a TTY, the tool falls back to per-page log lines (`--progress-every N`). Suppress all of it with `-q/--quiet`, or disable just the bar with `--no-progress-bar`.

## Related

- [Splitting large outputs](./splitting-large-outputs.md) — splitting the *output* (separate from batching the *input*).
- [CLI reference](../reference/cli.md) — all batching and cache flags.
