---
title: Changelog
description: Per-version release notes for pdf-data-extractor, mirroring the project's CHANGELOG.
sidebar_position: 1
keywords: [pdf-data-extractor changelog, release notes, version history]
---

# Changelog

All notable changes to **pdf-data-extractor** are tracked here. The project follows [Semantic Versioning](https://semver.org/) and the [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) format. This page mirrors the canonical `CHANGELOG.md` in the [source repository](https://github.com/aoneahsan/pdf-data-extractor/blob/main/CHANGELOG.md).

## 2.1.0 — 2026-06-08

A maintenance release that refreshes dependency floors to current stable versions and verifies the extractor against them end-to-end. **No API or behaviour changes** — the public CLI surface, pattern library, and output formats are identical to 2.0.0.

**Changed**
- Raised runtime dependency floors: `PyMuPDF>=1.27.2`, `pypdf>=6.13.0` (major bump from 5.x), `pdfplumber>=0.11.9`, `Pillow>=12.2.0` (major bump from 10.x), `tqdm>=4.68.1`.
- Raised build-tooling floors: `build>=1.5.0`, `twine>=6.2.0`.

**Verified**
- All modules compile; package imports; `--version` / `--list-patterns` work. A full `--engine full` extraction on a synthetic 2-page PDF returns exit 0 with correct email / phone / CNIC / URL matches under the upgraded majors. The `[ocr]` extra imports cleanly under Pillow 12.

**Notes**
- The optional `[docling]` extra (heavy ML stack) was not install-verified in this refresh; its floor stays at `docling>=2.0` and the lazy-import path is unchanged.

## 2.0.0 — 2026-05-16

First public PyPI release. Turns the project from a single-script tool into a proper package with a stable CLI surface, a pattern-extraction library, and split-file output.

**Added**
- Four CLI entry points (`pdf-data-extractor`, `pdf-dataextractor`, `pdf-dx`, `pdfdx`) plus `python -m pdf_data_extractor`.
- **Regex pattern extraction** — 23 built-in named patterns (email, phone international + US, URL, IPv4/IPv6, CNIC-PK, NIN-UK, SSN-US, IBAN with mod-97 validation, credit card with Luhn validation, UUID, MAC, ISO/US/EU dates, US ZIP, UK postcode, Bitcoin / Ethereum address, hashtag, mention, currency). Selectable via `--patterns` or `--patterns all`.
- **Custom regexes** via `--pattern NAME=REGEX` (repeatable) and a JSON config file via `--patterns-config`.
- `--patterns-only` mode and `--pattern-context N`.
- **Output formats**: `json` (default), `jsonl` (per page or per match), `csv` (pattern matches as flat rows).
- **Output splitting**: `--split-mb`, `--split-lines`, `--split-pages`, with a sibling `.index.json`; any combination rolls on whichever applicable cap fires first.
- `--list-patterns`; optional extras `[ocr]`, `[docling]`, `[all]`, `[build]`.
- Library API: `from pdf_data_extractor import extract_pdf, extract_patterns, BUILTIN_PATTERNS`.

**Changed**
- Moved from a single 1,640-line script into a `src/` layout package (`pdf_data_extractor.{cli,extractor,patterns,output}`).
- Cache schema bumped to v3 (patterns + `patterns-only` are now part of the options signature).
- Per-page records carry an optional `patterns` field and `match_count`; the document result carries a `patterns` summary.
- Logger renamed from `pdf_extractor` to `pdf_data_extractor`.

**Removed**
- The `VERSION` module constant — replaced by `pdf_data_extractor.__version__`.

**Migration notes**
- The old `python pdf_extractor.py file.pdf` form is gone — use `uvx pdf-data-extractor file.pdf`, `pipx run pdf-data-extractor file.pdf`, or `pip install pdf-data-extractor && pdf-dx file.pdf`.
- Existing caches under `~/.cache/pdf-data-extractor` are invalidated by the schema bump and rebuilt on the next run.

## 1.3.0 — 2026-05-12

Final pre-PyPI, script-only release. See the git history for details.
