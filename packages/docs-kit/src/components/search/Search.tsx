'use client';

import { Command } from 'cmdk';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search as SearchIcon, FileText, CornerDownLeft } from 'lucide-react';
import { create, insertMultiple, search as oramaSearch } from '@orama/orama';

interface Record { title: string; description: string; headings: string; content: string; url: string }

// Load the static index into Orama once, lazily, on first search.
let dbPromise: Promise<Awaited<ReturnType<typeof buildDb>>> | null = null;
async function buildDb() {
  const res = await fetch('/search-index.json');
  const records: Record[] = await res.json();
  const db = create({
    schema: { title: 'string', description: 'string', headings: 'string', content: 'string', url: 'string' },
  });
  await insertMultiple(db, records as unknown as Parameters<typeof insertMultiple>[1]);
  return db;
}
function getDb() {
  if (!dbPromise) dbPromise = buildDb();
  return dbPromise;
}

export function Search() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Record[]>([]);
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!query.trim()) { setResults([]); return; }
      const db = await getDb();
      const res = await oramaSearch(db, {
        term: query,
        properties: ['title', 'headings', 'content', 'description'],
        boost: { title: 4, headings: 2, description: 1.5 },
        tolerance: 1,
        limit: 8,
      });
      if (!cancelled) setResults(res.hits.map((h) => h.document as unknown as Record));
    })();
    return () => { cancelled = true; };
  }, [query]);

  const go = (url: string) => { setOpen(false); setQuery(''); router.push(url); };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 rounded-lg border bg-surface px-3 py-1.5 text-[0.82rem] text-muted transition-colors hover:text-fg"
      >
        <SearchIcon size={15} />
        <span className="hidden sm:inline">Search docs</span>
        <kbd className="ml-2 hidden sm:inline">⌘K</kbd>
      </button>

      <Command.Dialog open={open} onOpenChange={setOpen} shouldFilter={false} label="Search documentation">
        <div className="flex items-center gap-2 border-b px-4">
          <SearchIcon size={17} className="text-muted" />
          <Command.Input
            autoFocus
            value={query}
            onValueChange={setQuery}
            placeholder="Search the docs…"
            className="w-full bg-transparent py-3.5 text-[0.95rem] text-fg outline-none placeholder:text-muted"
          />
        </div>
        <Command.List className="thin-scroll max-h-[min(60vh,24rem)] overflow-y-auto p-2">
          {query.trim() && (
            <Command.Empty className="px-3 py-8 text-center text-[0.88rem] text-muted">
              No results for “{query}”.
            </Command.Empty>
          )}
          {results.map((r) => (
            <Command.Item
              key={r.url}
              value={r.url}
              onSelect={() => go(r.url)}
              className="flex cursor-pointer items-start gap-3 rounded-md px-3 py-2.5"
            >
              <FileText size={16} className="mt-0.5 shrink-0 text-muted" />
              <span className="min-w-0">
                <span className="block text-[0.9rem] font-medium text-fg">{r.title}</span>
                {r.description && <span className="block truncate text-[0.8rem] text-muted">{r.description}</span>}
              </span>
            </Command.Item>
          ))}
        </Command.List>
        <div className="flex items-center gap-3 border-t px-4 py-2 text-[0.72rem] text-muted">
          <span className="flex items-center gap-1"><CornerDownLeft size={12} /> to open</span>
          <span>esc to close</span>
          <span className="ml-auto">Powered by Orama</span>
        </div>
      </Command.Dialog>
    </>
  );
}
