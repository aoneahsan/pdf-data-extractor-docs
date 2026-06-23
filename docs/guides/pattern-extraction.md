---
title: Pattern extraction
description: Use the 23 built-in regex patterns, aliases, custom patterns, config files, and validators to pull structured identifiers out of PDF text.
sidebar_position: 1
keywords: [extract emails from pdf, pdf regex, extract phone numbers from pdf, pii extraction pdf, custom regex pdf]
---

# Pattern extraction

**Pattern extraction runs one or more regular expressions over each page's text and collects every match, grouped by pattern name, with page numbers and character offsets.** pdf-data-extractor ships 23 built-in named patterns (emails, phones, national IDs, financial identifiers, dates, and more) and lets you add your own with `--pattern NAME=REGEX` or a JSON config file.

Patterns are off by default — you turn them on with `--patterns`, `--pattern`, or `--patterns-config`. For the complete list of built-in names and what each matches, see the [Pattern library reference](../reference/patterns.md).

## Selecting built-in patterns

```bash
# all built-ins
pdf-data-extractor file.pdf --patterns all

# specific ones (comma-separated)
pdf-data-extractor file.pdf --patterns email,phone-intl,cnic-pk

# disable built-ins, only use your custom ones
pdf-data-extractor file.pdf --patterns none --pattern invoice='INV-\d{6}'
```

`--patterns` accepts any mix of built-in names, [aliases](#aliases), and the special tokens `all` and `none`. An unknown name is a **hard error** (the run stops) — a silent typo would otherwise produce empty output that looks like a clean result.

### Aliases

Convenient short names resolve to canonical patterns:

| Alias | Canonical |
|---|---|
| `phone` | `phone-intl` |
| `cnic` | `cnic-pk` |
| `nin` | `nin-uk` |
| `ssn` | `ssn-us` |
| `zip` | `zip-us` |
| `postcode` | `postcode-uk` |
| `cc`, `creditcard`, `card` | `credit-card` |
| `ip`, `ipaddress` | `ipv4` |
| `iso-date`, `iso8601` | `date-iso` |

## Custom patterns

Add a custom pattern inline. The flag is repeatable, and the first `=` separates the name from the regex (so the regex itself may contain `=`):

```bash
pdf-data-extractor file.pdf \
  --pattern invoice='INV-\d{6}' \
  --pattern internal-id='EMP[A-Z]\d{4}'
```

Custom names must not collide with another active pattern, and an invalid regex is reported with the exact `re` error.

## Config files

For a reusable selection, put it in a JSON file and pass `--patterns-config`:

```json title="patterns.json"
{
  "use": ["email", "url", "cnic-pk"],
  "custom": {
    "invoice-number": "INV-\\d{6}",
    "internal-id": "EMP[A-Z]\\d{4}"
  }
}
```

```bash
pdf-data-extractor file.pdf --patterns-config patterns.json
```

Both `use` and `custom` are optional. Flags layer on top of the file: a `--patterns` on the command line **replaces** the file's `use` list, while `--pattern` flags are **added** to the file's `custom` map.

## Validators — fewer false positives

Some patterns gate each regex match through a validator before accepting it:

| Pattern | Validator |
|---|---|
| `credit-card` | Luhn checksum (rejects any 12–19 digit run that fails the check digit). |
| `iban` | Mod-97 check over the rearranged IBAN. |
| `cnic-pk` | 13-digit sanity (rejects all-zeros / all-ones). |

This means a random 16-digit number in a table will not be reported as a credit card unless it actually passes Luhn.

## `--patterns-only` mode

When you only care about the matches, skip the heavy per-page work (tables, images, links, annotations, layout):

```bash
pdf-data-extractor file.pdf --patterns email,phone-intl --patterns-only -o out.json
```

This is significantly faster on large documents because it only extracts text and runs the regexes. It requires at least one pattern (otherwise there is nothing to do, and the tool exits with an error).

## Match context

Capture surrounding characters for review or verification:

```bash
pdf-data-extractor file.pdf --patterns email --pattern-context 40 -o out.json
```

Each match then carries a `context` field with 40 characters on either side. The default is `0` (no context).

## What a match looks like

With patterns enabled, each page gets a `patterns` object (matches grouped by name) and a `match_count`, and the document gets a `patterns` rollup with unique values and totals:

```json
{
  "pages": [
    {
      "page_number": 1,
      "patterns": {
        "email": [
          { "pattern": "email", "value": "jane@acme.com", "start": 152, "end": 165, "page_number": 1 }
        ]
      },
      "match_count": 1
    }
  ],
  "document": {
    "patterns": {
      "email": { "total_matches": 1, "unique_values": ["jane@acme.com"], "unique_count": 1 }
    }
  }
}
```

Within a single page, identical `(pattern, value)` pairs are de-duplicated, so an email repeated 50 times on one page lands once per page. The document-level rollup then unions unique values across all pages. See the [Output schema](../reference/output-schema.md) for the full shape.

## FAQ

**Can I extract matches to a spreadsheet?**
Yes — use `--format csv`, which writes a flat `page,pattern,value,start,end` table of every match.

**Do patterns run on OCR'd text too?**
Yes. Patterns run on the final page text *after* the OCR merge, so they pick up matches in both digital and scanned pages.

**Why did my custom pattern match nothing?**
Check the regex with Python's `re` first, and remember that JSON config files need the backslashes escaped (`\\d`, not `\d`). On the command line, single-quote the value so the shell doesn't eat the backslashes.

**How many built-in patterns are there?**
23. Run `pdf-data-extractor --list-patterns` to print them all, or see the [Pattern library reference](../reference/patterns.md).
