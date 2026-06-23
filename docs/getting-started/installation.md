---
title: Installation
description: Install pdf-data-extractor with pip, pipx, or uvx, including the optional OCR and Docling extras and the system dependencies they need.
sidebar_position: 1
keywords: [install pdf-data-extractor, pip install pdf data extractor, pipx, uvx, tesseract, poppler]
---

# Installation

**pdf-data-extractor is a pure Python package (`requires-python >= 3.10`, tested on Python 3.10–3.13). Install it with `pip`, or run it without installing using `pipx` or `uvx`.**

:::note Publishing status
The package is named `pdf-data-extractor` on PyPI. If `pip install pdf-data-extractor` reports that the project is not found, the PyPI release is still pending — in that case install from source (see [From source](#from-source) below). The commands here are the intended install path once the release is live.
:::

## Run without installing (recommended for one-offs)

```bash
# zero-install, recommended
uvx pdf-data-extractor file.pdf -o out.json

# or via pipx
pipx run pdf-data-extractor file.pdf -o out.json
```

`uvx` (from [uv](https://github.com/astral-sh/uv)) and `pipx run` fetch the package into a throwaway environment and execute it — nothing is added to your global Python.

## Install for repeated use

```bash
pip install pdf-data-extractor

# with OCR (also needs system tesseract + poppler — see below)
pip install 'pdf-data-extractor[ocr]'

# with the heavy IBM Docling pipeline
pip install 'pdf-data-extractor[docling]'

# everything
pip install 'pdf-data-extractor[all]'
```

After installing, **four equivalent commands** are on your PATH:

```bash
pdf-data-extractor file.pdf
pdf-dataextractor  file.pdf
pdf-dx             file.pdf
pdfdx              file.pdf
```

You can also run the package as a module:

```bash
python -m pdf_data_extractor file.pdf
```

## Optional extras

| Extra | Adds | Use it for |
|---|---|---|
| `[ocr]` | `pytesseract`, `pdf2image` | OCR fallback on scanned / image-only pages. **Also requires** system Tesseract + Poppler (below). |
| `[docling]` | `docling` (heavy ML stack) | The `--engine docling` semantic pipeline. Large download on first run. |
| `[all]` | both of the above | Everything. |
| `[build]` | `build`, `twine` | Building and publishing the package itself (maintainer use). |

The base install (no extras) includes everything for the default `fast` and `full` engines: `PyMuPDF`, `pypdf`, `pdfplumber`, `Pillow`, and `tqdm`.

## System dependencies (OCR only)

OCR needs two system tools that are **not** Python packages:

```bash
# Debian / Ubuntu
sudo apt-get install tesseract-ocr poppler-utils

# macOS (Homebrew)
brew install tesseract poppler

# extra OCR languages on Debian/Ubuntu (e.g. Arabic)
sudo apt-get install tesseract-ocr-ara
```

- **Tesseract** does the actual character recognition (`pytesseract` is just a wrapper around the `tesseract` binary).
- **Poppler** provides the `pdftoppm` renderer that `pdf2image` calls to turn pages into images.

If you do not install OCR, pdf-data-extractor still works on every text-based PDF — it simply skips the OCR fallback and logs a one-line notice when a page would have needed it.

## From source

```bash
git clone https://github.com/aoneahsan/pdf-data-extractor.git
cd pdf-data-extractor
pip install -e .          # or:  pip install -e '.[all]'
```

## Verify the install

```bash
pdf-data-extractor --version
pdf-data-extractor --list-patterns
```

The first prints the version; the second lists every built-in pattern name. If both run, you are ready for the [Quick Start](./quick-start.md).
