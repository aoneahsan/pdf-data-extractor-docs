---
title: Exit codes
description: The exit codes pdf-data-extractor returns and what each one means, for use in scripts and CI.
sidebar_position: 5
keywords: [pdf-data-extractor exit codes, cli exit status, scripting pdf extraction]
---

# Exit codes

**pdf-data-extractor returns a specific exit code for each outcome, so you can branch on it in scripts and CI.**

| Code | Meaning | Typical cause |
|---|---|---|
| `0` | Success | Extraction completed and output was written. |
| `1` | Unexpected error | An error that isn't one of the categories below (run with `-v` for a traceback). |
| `2` | Input not found | The PDF path does not exist. |
| `3` | Permission / encryption | The PDF is encrypted and no/incorrect `--password` was given. |
| `4` | Invalid arguments | Bad pattern name, invalid output plan, `--format csv` without `--patterns`, `--patterns-only` without patterns, conflicting flags. |
| `5` | Output write failed | The result could not be written to the target path (disk full, permissions, etc.). |
| `130` | Interrupted | `Ctrl-C`. Partial batches are saved to the cache — re-run the same command to resume. |

## Using exit codes in a script

```bash
if pdf-data-extractor "$1" --patterns email -o out.json; then
  echo "extracted"
else
  case $? in
    2) echo "no such file: $1" ;;
    3) echo "encrypted — pass --password" ;;
    4) echo "bad arguments" ;;
    5) echo "could not write output" ;;
    130) echo "interrupted — re-run to resume" ;;
    *) echo "failed" ;;
  esac
fi
```

In `--verbose` mode, code `1` errors also print a full traceback to stderr, which is useful when diagnosing a parsing problem in a specific PDF.
