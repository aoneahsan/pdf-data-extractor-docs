import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// ---------------------------------------------------------------------------
// pdf-data-extractor — Documentation site config
// Author: Ahsan Mahmood (https://aoneahsan.com)
// Source package: https://github.com/aoneahsan/pdf-data-extractor (PyPI: pdf-data-extractor)
// ---------------------------------------------------------------------------

const config: Config = {
  title: 'pdf-data-extractor',
  tagline:
    'Extract text, tables, images, links, forms, signatures, and regex matches from any PDF as JSON / JSONL / CSV.',
  favicon: 'img/favicon.svg',

  // Production URL — served from Firebase Hosting + GitHub Pages on the custom
  // domain pdf-data-extractor-docs.aoneahsan.com (static/CNAME).
  url: 'https://pdf-data-extractor-docs.aoneahsan.com',
  baseUrl: '/',

  organizationName: 'aoneahsan',
  projectName: 'pdf-data-extractor-docs',

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'warn',

  // SEO + AI-citability head tags injected into <head> of every page. The
  // JSON-LD payloads (WebSite, Organization, SoftwareSourceCode,
  // SoftwareApplication) help Google Rich Results, Perplexity, ChatGPT, and
  // Claude extract structured entity data when citing this documentation.
  headTags: [
    {
      tagName: 'link',
      attributes: {
        rel: 'canonical',
        href: 'https://pdf-data-extractor-docs.aoneahsan.com/',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'application-name',
        content: 'pdf-data-extractor Docs',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'apple-mobile-web-app-title',
        content: 'pdf-data-extractor',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        name: 'theme-color',
        content: '#dc2626',
      },
    },
    {
      tagName: 'script',
      attributes: {
        type: 'application/ld+json',
      },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'pdf-data-extractor Documentation',
        url: 'https://pdf-data-extractor-docs.aoneahsan.com',
        description:
          'Documentation for pdf-data-extractor, a Python CLI and library that extracts text, tables, images, links, form fields, signatures, metadata, and regex matches from any PDF as JSON, JSONL, or CSV. Resumable, batched, OCR-capable. Author: Ahsan Mahmood.',
        inLanguage: 'en',
        publisher: {
          '@type': 'Person',
          name: 'Ahsan Mahmood',
          url: 'https://aoneahsan.com',
          email: 'aoneahsan@gmail.com',
          sameAs: [
            'https://linkedin.com/in/aoneahsan',
            'https://github.com/aoneahsan',
            'https://www.npmjs.com/~aoneahsan',
          ],
        },
        license: 'https://opensource.org/licenses/MIT',
      }),
    },
    {
      tagName: 'script',
      attributes: {
        type: 'application/ld+json',
      },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareSourceCode',
        name: 'pdf-data-extractor',
        codeRepository: 'https://github.com/aoneahsan/pdf-data-extractor',
        programmingLanguage: 'Python',
        runtimePlatform: 'Python 3.10+',
        license: 'https://opensource.org/licenses/MIT',
        author: {
          '@type': 'Person',
          name: 'Ahsan Mahmood',
          url: 'https://aoneahsan.com',
        },
        description:
          'Python CLI + library that extracts text, tables, images, links, annotations, form fields, outline, metadata, embedded files, digital-signature info, and regex pattern matches from any PDF as JSON / JSONL / CSV. Resumable, batched, OCR-capable.',
        keywords:
          'pdf, pdf-extraction, pdf-parser, data-extraction, text-extraction, table-extraction, ocr, regex, cli, python',
      }),
    },
    {
      tagName: 'script',
      attributes: {
        type: 'application/ld+json',
      },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'pdf-data-extractor',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Linux, macOS, Windows (Python 3.10+)',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        url: 'https://github.com/aoneahsan/pdf-data-extractor',
        author: {
          '@type': 'Person',
          name: 'Ahsan Mahmood',
          url: 'https://aoneahsan.com',
        },
        description:
          'Command-line PDF data extractor: text, tables, images, links, forms, signatures, metadata, and 23 built-in regex patterns (emails, phones, CNICs, IBANs, credit cards) plus custom patterns, output as JSON / JSONL / CSV.',
        softwareVersion: '2.1.0',
        license: 'https://opensource.org/licenses/MIT',
      }),
    },
    {
      tagName: 'script',
      attributes: {
        type: 'application/ld+json',
      },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Ahsan Mahmood',
        alternateName: 'aoneahsan',
        url: 'https://aoneahsan.com',
        email: 'aoneahsan@gmail.com',
        sameAs: [
          'https://linkedin.com/in/aoneahsan',
          'https://github.com/aoneahsan',
          'https://www.npmjs.com/~aoneahsan',
          'https://aoneahsan.com',
        ],
        founder: {
          '@type': 'Person',
          name: 'Ahsan Mahmood',
        },
      }),
    },
  ],

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  trailingSlash: false,

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },
  themes: ['@docusaurus/theme-mermaid'],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // `docs/` is BOTH the published content dir and the home of the
          // fixed-path internal file docs/MANUAL-TASKS.md. Keep the path (the
          // global rule fixes it) but never publish it — this repo is public.
          // NOTE: `exclude` REPLACES the plugin defaults, so they are restated.
          exclude: [
            '**/_*.{js,jsx,ts,tsx,md,mdx}',
            '**/_*/**',
            '**/*.test.{js,jsx,ts,tsx}',
            '**/__tests__/**',
            'MANUAL-TASKS.md',
          ],
          routeBasePath: '/',
          editUrl: 'https://github.com/aoneahsan/pdf-data-extractor-docs/edit/main/',
          showLastUpdateTime: true,
          breadcrumbs: true,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          changefreq: 'weekly',
          priority: 0.7,
          lastmod: 'date',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/social-card.svg',
    metadata: [
      {
        name: 'description',
        content:
          'Documentation for pdf-data-extractor — a Python CLI + library that extracts text, tables, images, links, form fields, signatures, metadata, and regex matches from any PDF as JSON / JSONL / CSV. Resumable, batched, OCR-capable. By Ahsan Mahmood.',
      },
      {
        name: 'keywords',
        content:
          'pdf data extractor, extract data from pdf, pdf to json, pdf to csv, pdf table extraction, pdf text extraction python, pdf regex extraction, pdf ocr cli, extract emails from pdf, extract tables from pdf, python pdf parser, pdf form fields, pdf signatures, pymupdf, pdfplumber, pypdf',
      },
      { name: 'author', content: 'Ahsan Mahmood' },
      { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:creator', content: '@aoneahsan' },
      { name: 'twitter:site', content: '@aoneahsan' },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'pdf-data-extractor Docs' },
      { property: 'og:locale', content: 'en_US' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'article:author', content: 'Ahsan Mahmood' },
    ],
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },
    navbar: {
      title: 'pdf-data-extractor',
      logo: {
        alt: 'pdf-data-extractor logo',
        src: 'img/logo.svg',
        srcDark: 'img/logo.svg',
        width: 32,
        height: 32,
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'mainSidebar',
          position: 'left',
          label: 'Docs',
        },
        {
          to: '/getting-started/quick-start',
          label: 'Quick Start',
          position: 'left',
        },
        {
          to: '/reference/cli',
          label: 'CLI',
          position: 'left',
        },
        {
          to: '/about-the-author',
          label: 'Author',
          position: 'right',
        },
        {
          href: 'https://github.com/aoneahsan/pdf-data-extractor',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            { label: 'Introduction', to: '/intro' },
            { label: 'Installation', to: '/getting-started/installation' },
            { label: 'Quick Start', to: '/getting-started/quick-start' },
            { label: 'CLI Reference', to: '/reference/cli' },
          ],
        },
        {
          title: 'Project',
          items: [
            { label: 'Source (GitHub)', href: 'https://github.com/aoneahsan/pdf-data-extractor' },
            { label: 'Pattern library', to: '/reference/patterns' },
            { label: 'Changelog', to: '/changelog' },
          ],
        },
        {
          title: 'Built by Ahsan Mahmood',
          items: [
            { label: 'aoneahsan.com', href: 'https://aoneahsan.com' },
            { label: 'LinkedIn', href: 'https://linkedin.com/in/aoneahsan' },
            { label: 'GitHub', href: 'https://github.com/aoneahsan' },
            { label: 'npm packages', href: 'https://www.npmjs.com/~aoneahsan' },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Ahsan Mahmood. Built with Docusaurus. pdf-data-extractor is MIT-licensed.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'python', 'diff'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
