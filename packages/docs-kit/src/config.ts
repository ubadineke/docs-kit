// Config types + pure nav helpers. No 'use client' and no fs — safe to import from anywhere.
// A consuming project defines a DocsConfig object and passes it to the engine (via provider + routes).

export interface NavItem {
  title: string;
  /** Path under content/, without extension. Also the URL: /docs/<slug>. */
  slug: string;
}

export interface NavGroup {
  group: string;
  items: NavItem[];
}

export interface DocsConfig {
  name: string;
  description: string;
  logo: { text: string; emoji?: string };
  nav: NavGroup[];
  social?: { github?: string; x?: string };
  /** OpenAPI spec (served from /public) for the Scalar API playground. */
  apiReference?: { specUrl: string; title?: string };
  /** Brand theme ids available in the switcher; must match [data-theme] blocks in the app's CSS. */
  themes?: string[];
}

export function flatNav(config: DocsConfig): NavItem[] {
  return config.nav.flatMap((g) => g.items);
}

export function getPrevNext(config: DocsConfig, slug: string): { prev: NavItem | null; next: NavItem | null } {
  const flat = flatNav(config);
  const i = flat.findIndex((item) => item.slug === slug);
  if (i === -1) return { prev: null, next: null };
  return {
    prev: i > 0 ? flat[i - 1] : null,
    next: i < flat.length - 1 ? flat[i + 1] : null,
  };
}
