import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

/**
 * Sidebar layout for pdf-data-extractor docs (Diátaxis-flavoured):
 *   intro → Getting Started → Guides (how-to) → Reference → Examples / FAQ / Changelog → About.
 */
const sidebars: SidebarsConfig = {
  mainSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Getting Started',
      collapsed: false,
      items: [
        'getting-started/installation',
        'getting-started/quick-start',
      ],
    },
    {
      type: 'category',
      label: 'Guides',
      collapsed: false,
      items: [
        'guides/pattern-extraction',
        'guides/output-formats',
        'guides/splitting-large-outputs',
        'guides/resumable-batching',
        'guides/ocr',
        'guides/engines',
      ],
    },
    {
      type: 'category',
      label: 'Reference',
      collapsed: false,
      items: [
        'reference/cli',
        'reference/patterns',
        'reference/library-api',
        'reference/output-schema',
        'reference/exit-codes',
      ],
    },
    'examples',
    'faq',
    'changelog',
    {
      type: 'category',
      label: 'About',
      collapsed: true,
      items: ['about-the-author'],
    },
  ],
};

export default sidebars;
