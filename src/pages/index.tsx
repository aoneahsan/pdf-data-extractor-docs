import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

import styles from './index.module.css';

type Feature = {
  title: string;
  body: string;
};

const FEATURES: Feature[] = [
  {
    title: 'Everything from a PDF',
    body: 'Text, tables, images, links, annotations, form fields, the outline (TOC), metadata, embedded file attachments, and digital-signature info — in one pass, as structured JSON.',
  },
  {
    title: '23 built-in regex patterns + your own',
    body: 'Pull emails, phone numbers, URLs, CNICs, IBANs, credit cards (Luhn-checked), SSNs, IPs, dates, and more. Add custom patterns with --pattern NAME=REGEX or a config file.',
  },
  {
    title: 'JSON · JSONL · CSV',
    body: 'Choose a single nested JSON document, a line stream (one page or one match per line), or a flat CSV of pattern matches. Roll giant outputs into capped part files automatically.',
  },
  {
    title: 'Resumable & batched',
    body: 'Pages are processed in cached batches. Re-run the same command and it picks up at the first unfinished batch — interrupt a 50,000-page job and resume it later.',
  },
  {
    title: 'OCR for scanned PDFs',
    body: 'Falls back to Tesseract on image-only pages (auto / forced / off), with configurable language, DPI, and threshold. Batched rendering keeps it fast.',
  },
  {
    title: 'CLI and library',
    body: 'Four console commands (pdf-data-extractor / pdf-dx / pdfdx / …) plus python -m pdf_data_extractor, or import extract_pdf() and use it in your own code. MIT-licensed, runs locally.',
  },
];

function HomepageHeader(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <h1 className={styles.heroTitle}>{siteConfig.title}</h1>
        <p className={styles.heroTagline}>{siteConfig.tagline}</p>
        <div className={styles.heroCode}>uvx pdf-data-extractor file.pdf -o out.json</div>
        <div className={styles.buttons}>
          <Link
            className="button button--primary button--lg"
            to="/getting-started/quick-start"
          >
            Quick Start
          </Link>
          <Link
            className="button button--secondary button--lg"
            to="/getting-started/installation"
          >
            Installation
          </Link>
          <Link
            className="button button--outline button--lg"
            href="https://github.com/aoneahsan/pdf-data-extractor"
          >
            View source
          </Link>
        </div>
      </div>
    </header>
  );
}

function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.featuresWrap}>
      <div className="container">
        <div className="row">
          {FEATURES.map((f) => (
            <div key={f.title} className="col col--4" style={{ marginBottom: '1.5rem' }}>
              <div className={styles.featureCard}>
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p className={styles.featureBody}>{f.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AuthorStrip(): ReactNode {
  return (
    <section className={styles.authorStrip}>
      <div className="container">
        <p>
          Built and maintained by{' '}
          <Link href="https://aoneahsan.com">Ahsan Mahmood</Link> —{' '}
          <Link href="https://linkedin.com/in/aoneahsan">LinkedIn</Link> ·{' '}
          <Link href="https://github.com/aoneahsan">GitHub</Link> ·{' '}
          <Link href="https://www.npmjs.com/~aoneahsan">npm</Link>
        </p>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={`${siteConfig.title} — extract everything from any PDF as JSON / JSONL / CSV`}
      description="Documentation for pdf-data-extractor: a Python CLI + library that extracts text, tables, images, links, form fields, signatures, metadata, and regex matches from any PDF. Resumable, batched, OCR-capable."
    >
      <HomepageHeader />
      <main>
        <HomepageFeatures />
        <AuthorStrip />
      </main>
    </Layout>
  );
}
