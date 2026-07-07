import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

// Content is read from the CONSUMING app's working directory, so each app owns its own content/.
export const CONTENT_DIR = path.join(process.cwd(), 'content');

export interface Frontmatter {
  title: string;
  description?: string;
}

export interface Doc {
  slug: string;
  slugParts: string[];
  frontmatter: Frontmatter;
  source: string;
}

/** All doc slugs (e.g. "guides/theming") discovered under content/. */
export function getAllSlugs(): string[] {
  const out: string[] = [];
  const walk = (dir: string, prefix: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full, `${prefix}${entry.name}/`);
      } else if (entry.name.endsWith('.mdx')) {
        out.push(`${prefix}${entry.name.replace(/\.mdx$/, '')}`);
      }
    }
  };
  if (fs.existsSync(CONTENT_DIR)) walk(CONTENT_DIR, '');
  return out;
}

export function readDoc(slugParts: string[]): Doc | null {
  const slug = (slugParts.length ? slugParts : ['introduction']).join('/');
  const file = path.join(CONTENT_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, 'utf8');
  const { content, data } = matter(raw);
  return {
    slug,
    slugParts: slug.split('/'),
    frontmatter: data as Frontmatter,
    source: content,
  };
}
