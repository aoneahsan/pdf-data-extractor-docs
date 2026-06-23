---
title: Pattern library
description: The 23 built-in regex patterns in pdf-data-extractor — emails, phones, national IDs, financial identifiers, dates, and more — with their validators and aliases.
sidebar_position: 2
keywords: [pdf regex patterns, extract emails, extract iban, extract credit card, cnic, ssn, built-in patterns]
---

# Pattern library

**pdf-data-extractor ships 23 built-in named regex patterns.** Enable any of them with `--patterns NAME1,NAME2` (or `all` / `none`), and run `pdf-data-extractor --list-patterns` to print the live list. See the [Pattern extraction guide](../guides/pattern-extraction.md) for how to select, combine, and customise them.

A few patterns gate each match through a **validator** that rejects matches failing a real-world check (a Luhn checksum, an IBAN mod-97, a CNIC sanity check) — those columns are noted below.

## Built-in patterns

| Name | Matches | Validator |
|---|---|---|
| `email` | RFC-5322-ish email addresses | — |
| `phone-intl` | International phone numbers starting with a `+` country code | — |
| `phone-us` | US-style phone numbers, e.g. `(415) 555-2671` | — |
| `url` | HTTP(S) URLs | — |
| `ipv4` | IPv4 addresses (0–255 per octet) | — |
| `ipv6` | IPv6 addresses (common forms) | — |
| `cnic-pk` | Pakistani CNIC (`XXXXX-XXXXXXX-X`) | 13-digit sanity (rejects all-zeros / all-ones) |
| `nin-uk` | UK National Insurance Number | — |
| `ssn-us` | US Social Security Number (`XXX-XX-XXXX`, excludes invalid ranges) | — |
| `iban` | International Bank Account Number | mod-97 check |
| `credit-card` | Credit card number | Luhn checksum |
| `uuid` | UUID (8-4-4-4-12 hex) | — |
| `mac` | MAC address (colon- or hyphen-separated) | — |
| `date-iso` | ISO-8601 date / datetime | — |
| `date-us` | US-style date `MM/DD/YYYY` | — |
| `date-eu` | EU-style date `DD/MM/YYYY` (also `.` and `-`) | — |
| `zip-us` | US ZIP code (5 or 9 digits) | — |
| `postcode-uk` | UK postcode | — |
| `bitcoin` | Legacy Bitcoin P2PKH/P2SH address (format only) | — |
| `ethereum` | Ethereum-style `0x` address (format only) | — |
| `hashtag` | Social-media hashtag | — |
| `mention` | Social-media `@mention` | — |
| `currency` | Currency amounts in major symbols and ISO codes | — |

## Aliases

These convenience names resolve to the canonical pattern:

| Alias | → |
|---|---|
| `phone` | `phone-intl` |
| `cnic` | `cnic-pk` |
| `nin` | `nin-uk` |
| `ssn` | `ssn-us` |
| `zip` | `zip-us` |
| `postcode` | `postcode-uk` |
| `cc` / `creditcard` / `card` | `credit-card` |
| `ip` / `ipaddress` | `ipv4` |
| `iso-date` / `iso8601` | `date-iso` |

## Special tokens

| Token | Meaning |
|---|---|
| `all` | Every built-in pattern. |
| `none` | No built-ins (use with `--pattern` to run only custom patterns). |

`all` and `none` cannot be combined, and any unknown pattern name is a hard error.

## Honest limitations

These are pragmatic regexes, not authoritative validators:

- **Format-only patterns** (`bitcoin`, `ethereum`, `uuid`, `mac`, dates, postcodes) check shape, not whether the value is real or in use.
- **Validated patterns** (`credit-card`, `iban`, `cnic-pk`) reject values that fail a checksum/sanity test, which removes most accidental matches — but a checksum-valid number is not proof of a real account.
- A pattern can still match unintended text (e.g. a long product code resembling a phone number). Use `--pattern-context` to capture surrounding text for review, and prefer the narrowest pattern set for the job.

For programmatic access to the pattern objects (`BUILTIN_PATTERNS`, `Pattern`, `compile_patterns`), see the [Library API](./library-api.md).
