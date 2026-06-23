# pdf-data-extractor-docs

Public documentation site for [**pdf-data-extractor**](https://github.com/aoneahsan/pdf-data-extractor) — a Python CLI + library that extracts text, tables, images, links, form fields, signatures, metadata, and regex matches from any PDF as JSON / JSONL / CSV.

Built with [Docusaurus 3](https://docusaurus.io/). Deployed to **Firebase Hosting** and **GitHub Pages** at `https://pdf-data-extractor-docs.aoneahsan.com`.

## Develop

This is a **yarn-only** repo (Node ≥ 18).

```bash
yarn install        # install dependencies
yarn start          # local dev server on :5962 (user runs this; the agent does not)
yarn typecheck      # tsc --noEmit
yarn build          # production build → ./build
yarn serve          # preview the built site on :5963
```

## Deploy

- **GitHub Pages** (default, zero-cost): pushing to `main` triggers `.github/workflows/deploy-pages.yml`. Enable it once in repo Settings → Pages → Source = "GitHub Actions". The custom domain comes from `static/CNAME`.
- **Firebase Hosting** (alternative): `yarn firebase:deploy` (project `pdf-data-extractor-docs`).

## Structure

```
docs/               Markdown documentation (Diátaxis-flavoured)
src/pages/          Custom homepage
src/css/            Brand theme
static/             robots.txt, llms.txt, humans.txt, security.txt, CNAME, images
docusaurus.config.ts   Site config + SEO/JSON-LD head tags
sidebars.ts         Sidebar layout
```

## Source of truth

Every documented fact comes from the [`pdf-data-extractor`](https://github.com/aoneahsan/pdf-data-extractor) source (`src/pdf_data_extractor/`). No invented flags or behaviour — when the CLI surface, patterns, or output schema change, update the docs here.

## Author

[Ahsan Mahmood](https://aoneahsan.com) — [GitHub](https://github.com/aoneahsan) · [LinkedIn](https://linkedin.com/in/aoneahsan) · [npm](https://www.npmjs.com/~aoneahsan)

MIT-licensed.
