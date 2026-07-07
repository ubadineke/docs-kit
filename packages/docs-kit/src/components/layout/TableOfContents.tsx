'use client';

import { useEffect, useState } from 'react';
import clsx from 'clsx';
import type { TocEntry } from '../../lib/toc';

export function TableOfContents({ toc }: { toc: TocEntry[] }) {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    if (!toc.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: '0% 0% -80% 0%', threshold: 1 },
    );
    for (const { id } of toc) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [toc]);

  if (toc.length < 2) return null;

  return (
    <aside className="thin-scroll sticky top-14 hidden h-[calc(100vh-3.5rem)] w-56 shrink-0 overflow-y-auto py-8 xl:block">
      <p className="mb-3 text-[0.72rem] font-semibold uppercase tracking-wider text-muted">On this page</p>
      <ul className="space-y-1.5 border-l">
        {toc.map((entry) => (
          <li key={entry.id} style={{ paddingLeft: entry.depth === 3 ? '1.5rem' : '0.85rem' }}>
            <a
              href={`#${entry.id}`}
              className={clsx(
                'block text-[0.82rem] leading-snug transition-colors -ml-px border-l',
                activeId === entry.id ? 'font-medium' : 'border-transparent text-muted hover:text-fg',
              )}
              style={
                activeId === entry.id
                  ? { color: 'var(--brand)', borderColor: 'var(--brand)', paddingLeft: '0.6rem' }
                  : { paddingLeft: '0.6rem' }
              }
            >
              {entry.title}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
