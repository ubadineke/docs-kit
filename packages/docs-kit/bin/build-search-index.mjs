#!/usr/bin/env node
// Build-time search index: walk content/, strip MDX to plain text, emit public/search-index.json.
// The client loads this JSON into Orama on first ⌘K. Runs in the CONSUMER app's cwd. Wired via prebuild.
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const CONTENT_DIR = path.join(process.cwd(), 'content');
const OUT_FILE = path.join(process.cwd(), 'public', 'search-index.json');

function walk(dir, prefix = '') {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(full, `${prefix}${entry.name}/`));
    else if (entry.name.endsWith('.mdx')) files.push({ slug: `${prefix}${entry.name.replace(/\.mdx$/, '')}`, full });
  }
  return files;
}

function toPlainText(md) {
  return md
    .replace(/```[\s\S]*?```/g, ' ')      // code fences
    .replace(/^import .*$/gm, ' ')          // imports
    .replace(/<[^>]+>/g, ' ')               // JSX/HTML tags
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')  // images
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1') // links → text
    .replace(/[#>*_`|-]/g, ' ')             // md punctuation
    .replace(/\s+/g, ' ')
    .trim();
}

function headings(md) {
  return [...md.matchAll(/^#{1,3}\s+(.+)$/gm)].map((m) => m[1].replace(/[*_`]/g, '').trim());
}

const records = [];
if (fs.existsSync(CONTENT_DIR)) {
  for (const { slug, full } of walk(CONTENT_DIR)) {
    const { content, data } = matter(fs.readFileSync(full, 'utf8'));
    records.push({
      id: slug,
      title: data.title ?? slug,
      description: data.description ?? '',
      url: `/docs/${slug}`,
      headings: headings(content).join(' · '),
      content: toPlainText(content).slice(0, 4000),
    });
  }
}

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
fs.writeFileSync(OUT_FILE, JSON.stringify(records));
console.log(`[search] indexed ${records.length} pages → ${path.relative(process.cwd(), OUT_FILE)}`);
