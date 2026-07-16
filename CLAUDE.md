# CLAUDE.md — pdf-data-extractor-docs

**Last Updated**: 2026-06-23

Public Docusaurus 3 documentation site for the `pdf-data-extractor` Python package
(CLI + library). PUBLIC repo (free GitHub Pages hosting). The package itself lives in the
sibling **private** repo `/home/ahsan/Documents/01-code/projects/pdf-data-extractor/`.

## Task Speed Over Docs (IRON-SOLID — BEHAVIORAL)

Finish the real task fast + correctly FIRST; docs/trackers/sync are a footnote (≤~20% of effort) — never let recording outpace the fix. HARD STOP when doc work outpaces the change → ship, then ONE line if anything. No new summary/status/completion files unless asked; edit/delete over add. Full rule: `~/.claude/CLAUDE.md`.

## Identity

| Key | Value |
|---|---|
| Repo | `pdf-data-extractor-docs` (`github.com/aoneahsan/pdf-data-extractor-docs`, **PUBLIC**, remote `o`) |
| Type | Docusaurus 3 documentation site (classic preset + Mermaid) |
| Package manager | yarn (NEVER npm/pnpm); Node ≥ 18 |
| Live URL | https://pdf-data-extractor-docs.aoneahsan.com (Firebase Hosting + GitHub Pages; DNS/custom-domain is a user step) |
| Documented package | `pdf-data-extractor` (PyPI; publish pending) — source: `../pdf-data-extractor/src/pdf_data_extractor/` |
| Dev ports | start 5962 / serve 5963 |
| Build gates | `yarn typecheck` (tsc --noEmit) · `yarn build` (→ `./build`) — both must exit 0 |

## Critical rules

| Rule | Detail |
|---|---|
| Yarn only | Never `npm install` / `pnpm add`. Only `yarn.lock`. |
| No dev server in agent runs | Agent runs `yarn build` / `yarn typecheck` to verify, never `yarn start`. The user runs and tests. |
| Single source of truth | Every documented fact (flag, pattern, output field) MUST come from `../pdf-data-extractor/src/`. No invented behaviour. When the CLI surface / patterns / output schema change, update the docs in the same task. |
| Honest framing | Say what the tool does NOT do as clearly as what it does. |
| No secrets | This is a public repo — nothing private ever committed. |
| One commit per task | One descriptive commit per docs change/batch; push to `o main`. |

## Gitignore Hygiene (IRON-SOLID)
`.gitignore` stays current with the project structure — ignore only recoverable artifacts (build/`dist`/`www`/`node_modules`/logs/caches/IDE), never lose source. Custom rules always present: `*.ignore.*`, `project-record-ignore/`. This is a **PUBLIC** repo -> secrets/`.env`/keystores are NEVER tracked.
Full rule + private/public protocol: `~/.claude/rules/project-config.md`.
Gitignore Last Verified: 2026-06-24

## Hosting

- **GitHub Pages**: `.github/workflows/deploy-pages.yml` publishes on push to `main` (enable Pages → Source = GitHub Actions once). Custom domain via `static/CNAME`.
- **Firebase Hosting**: `yarn firebase:deploy` (project `pdf-data-extractor-docs`); config in `firebase.json` + `.firebaserc`.

## Content tracker

`docs/tracking/pdf-data-extractor-docs-content-tracker.json` (resumable batch state).

## SEO + AEO

robots.txt (AI-bot allowlist) + llms.txt + sitemap.xml + JSON-LD (WebSite, Organization,
SoftwareSourceCode, SoftwareApplication) are in place. Per-page: definition-first intros,
FAQ blocks, distinct titles/descriptions. Playbook: `~/.claude/rules/seo-aeo-ranking.md`.


## Sub-agents & Skills — Main-Context-First (IRON-SOLID)
Default/built-in sub-agents (`general-purpose`, `Explore`, `Plan`, `claude`, `fork`, …) do NOT have
access to `/skills`, so delegating to them silently SKIPS the skills RULE #0 requires. Do all
skill-relevant work in the **MAIN context**; use a sub-agent ONLY when a **custom** agent exists in
`.claude/agents/` for that job; a default `Explore`/`Plan` agent is allowed ONLY for read-only,
no-skill search/exploration. When a relevant skill is missing, **install/enable it** rather than
proceeding skill-less. (Owner directive 2026-07-11; full text in `~/.claude/CLAUDE.md`.)

<!-- RULE:main-context-model-workflow v2026-07-16 -->
## Main-Context + Skills + Model Workflow (IRON-SOLID — CRITICAL)
1. **NO default/built-in sub-agents** (`general-purpose`, `Explore`, `Plan`, `claude`, `fork`, …) for ANY work in
   this project — they cannot invoke /skills, which RULE #0 makes mandatory. Do ALL work (planning, implementation,
   review, exploration) in the MAIN context. A sub-agent is allowed ONLY when a CUSTOM agent exists in
   `.claude/agents/` for that exact job.
2. **Skills always:** before any task, scan the available-skills list and invoke EVERY relevant skill; if a needed
   skill is missing, download/enable/install it (or use the nearest installed equivalent and say so) — never
   proceed skill-less.
3. **Model workflow:** PLAN and REVIEW on **Fable 5**; EXECUTE the approved plan on **Opus 4.8**. Plans in
   `~/.claude/plans/`; multi-phase features keep a resumable tracker (`docs/features/<slug>/00-tracker.json`),
   resumed rather than re-planned from zero.

Global records (rules, policy, audit reports) live in the `ahsan-notebook` repo at
`static/assets/claude-code/`; the `~/.claude/…` paths are symlinks into it. Full text: `~/.claude/CLAUDE.md`.
(Owner directives 2026-07-11 / 2026-07-14; fleet-rolled 2026-07-16.)
