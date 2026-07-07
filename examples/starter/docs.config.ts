import type { DocsConfig } from 'docs-kit';

// ─────────────────────────────────────────────────────────────────────────────
// The ONE file that defines this site. Swap it (plus content/ and the theme tokens
// in globals.css) to point the same engine at a different project.
// ─────────────────────────────────────────────────────────────────────────────
export const docsConfig: DocsConfig = {
  name: 'Docs Kit',
  description: 'A detachable, own-every-pixel docs engine — smart search, deep theming, API playground.',
  logo: { text: 'Docs Kit', emoji: '◆' },
  nav: [
    {
      group: 'Getting started',
      items: [
        { title: 'Introduction', slug: 'introduction' },
        { title: 'Quickstart', slug: 'quickstart' },
      ],
    },
    {
      group: 'Guides',
      items: [
        { title: 'Writing content', slug: 'guides/writing-content' },
        { title: 'Theming', slug: 'guides/theming' },
        { title: 'Smart search', slug: 'guides/search' },
      ],
    },
    {
      group: 'Reference',
      items: [{ title: 'Components', slug: 'components' }],
    },
  ],
  social: { github: 'https://github.com/' },
  apiReference: { specUrl: '/openapi.yaml', title: 'API Reference' },
  themes: ['indigo', 'aurora'],
};

export default docsConfig;
