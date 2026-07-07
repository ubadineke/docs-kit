import GithubSlugger from 'github-slugger';

export interface TocEntry {
  depth: 2 | 3;
  title: string;
  id: string;
}

/**
 * Extract an on-page table of contents (h2/h3) from raw MDX. Code fences are stripped first so a
 * `# comment` inside a code block never leaks into the TOC. Slugs match rehype-slug's output.
 */
export function getToc(source: string): TocEntry[] {
  const withoutCode = source.replace(/```[\s\S]*?```/g, '');
  const slugger = new GithubSlugger();
  const entries: TocEntry[] = [];

  for (const line of withoutCode.split('\n')) {
    const m = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (!m) continue;
    const depth = m[1].length as 2 | 3;
    const title = m[2].replace(/[*_`]/g, '').trim();
    entries.push({ depth, title, id: slugger.slug(title) });
  }
  return entries;
}
