// Server-only entry: MDX compilation + filesystem content reads. Import from server components only.

export { compileDoc } from './render';
export { getAllSlugs, readDoc, CONTENT_DIR } from './lib/content';
export type { Doc, Frontmatter } from './lib/content';
export { getToc } from './lib/toc';
export type { TocEntry } from './lib/toc';
