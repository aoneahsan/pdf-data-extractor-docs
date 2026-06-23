---
title: Library API
description: Use pdf-data-extractor from Python — extract_pdf, extract_patterns, compile_patterns, BUILTIN_PATTERNS, and the Pattern / PatternMatch dataclasses.
sidebar_position: 3
keywords: [python pdf library, extract_pdf, extract_patterns, pdf_data_extractor api]
---

# Library API

**Everything the CLI does is also available as a Python library.** Import the public API from the top-level package:

```python
from pdf_data_extractor import (
    extract_pdf,
    extract_patterns,
    compile_patterns,
    BUILTIN_PATTERNS,
    Pattern,
    PatternMatch,
    __version__,
)
```

## `extract_pdf(path, *, ...) -> dict`

Extracts everything from a PDF and returns a JSON-serializable dict (`{ file, document, pages }` for the `fast`/`full` engines, or `{ file, docling_document }` for `docling`). All options are keyword-only and mirror the CLI flags.

```python
from pdf_data_extractor import extract_pdf

result = extract_pdf(
    "report.pdf",
    engine="fast",                 # "fast" | "full" | "docling"
    patterns=None,                 # list[Pattern] | None  (see compile_patterns)
    patterns_only=False,
    ocr_mode="auto",               # "auto" | "all" | "off"
    max_pages=10,
)

print(result["document"]["metadata"]["title"])
for page in result["pages"]:
    print(page["page_number"], page["char_count"])
```

### Key parameters

| Parameter | Default | Notes |
|---|---|---|
| `path` | — | Path to the PDF (`str` or `os.PathLike`). |
| `engine` | `"fast"` | `"fast"`, `"full"`, or `"docling"`. |
| `password` | `""` | For encrypted PDFs. |
| `ocr_mode` | `"auto"` | `"auto"`, `"all"`, or `"off"`. |
| `ocr_lang` / `ocr_threshold` / `ocr_dpi` / `ocr_batch_size` | `"eng"` / `40` / `300` / `20` | OCR tuning. |
| `embed_images` / `image_dir` | `False` / `None` | Embed base64 image bytes / save images to a dir. |
| `max_pages` / `pages_spec` | `None` / `None` | Limit pages; `pages_spec` like `"1-5,10"` overrides `max_pages`. |
| `no_tables` / `table_engine` | `False` / `"auto"` | Table extraction control. |
| `no_layout` / `layout_engine` | `True` / `"pdfplumber"` | Layout-preserving text (off by default). |
| `page_timeout` | `30.0` | Soft per-page timeout in seconds (`None` disables). |
| `batch_size` / `no_batch` / `no_resume` / `keep_cache` / `cache_dir` | `10` / `False` / `False` / `False` / `None` | Batching + resumable cache. |
| `patterns` | `None` | A `list[Pattern]` (build one with `compile_patterns`). |
| `patterns_only` | `False` | Skip non-text extraction. |
| `pattern_context_chars` | `0` | Context characters per match. |
| `show_progress_bar` / `progress_every` | `True` / `1` | Progress reporting. |

Raises `FileNotFoundError` (missing PDF), `PermissionError` (encrypted, wrong password), and `ValueError` (bad arguments).

## `compile_patterns(use=None, *, custom=None, custom_flags=0) -> list[Pattern]`

Builds the active pattern list to pass to `extract_pdf(patterns=...)`. `use` accepts built-in names, aliases, and `all` / `none`; `custom` maps a name to a raw regex string.

```python
from pdf_data_extractor import compile_patterns, extract_pdf

patterns = compile_patterns(
    use=["email", "phone-intl", "cnic-pk"],
    custom={"invoice": r"INV-\d{6}"},
)

result = extract_pdf("file.pdf", patterns=patterns, patterns_only=True)
print(result["document"]["patterns"]["email"]["unique_values"])
```

Unknown names raise `ValueError` (a loud failure beats silently matching nothing).

## `extract_patterns(text, patterns, *, page_number=None, context_chars=0, dedupe=True)`

Runs patterns against an arbitrary string (not just PDFs) and returns matches grouped by name as `dict[str, list[PatternMatch]]`.

```python
from pdf_data_extractor import compile_patterns, extract_patterns

patterns = compile_patterns(use=["email", "url"])
matches = extract_patterns("Ping jane@acme.com or see https://acme.com", patterns)

for name, found in matches.items():
    for m in found:
        print(name, m.value, m.start, m.end)
# email jane@acme.com 5 18
# url https://acme.com 26 42
```

## Dataclasses

### `Pattern`

A frozen dataclass describing a named pattern:

```python
@dataclass(frozen=True)
class Pattern:
    name: str
    regex: re.Pattern[str]
    description: str = ""
    validator: Callable[[str], bool] | None = None
```

### `PatternMatch`

A single match, with a `to_dict()` for serialization:

```python
@dataclass
class PatternMatch:
    pattern: str
    value: str
    start: int
    end: int
    page_number: int | None = None
    context: str | None = None
```

## `BUILTIN_PATTERNS`

A `dict[str, Pattern]` of every built-in pattern, keyed by name. Inspect or reuse them directly:

```python
from pdf_data_extractor import BUILTIN_PATTERNS

print(sorted(BUILTIN_PATTERNS))           # all 23 names
print(BUILTIN_PATTERNS["email"].regex.pattern)
```

See the [Pattern library](./patterns.md) for the full list and the [Output schema](./output-schema.md) for the shape `extract_pdf` returns.
