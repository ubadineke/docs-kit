'use client';

import { useState, type ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';

export function Accordion({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="my-3 overflow-hidden rounded-[var(--radius)] border">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-2 bg-surface px-4 py-3 text-left text-[0.92rem] font-medium text-fg"
      >
        <ChevronRight
          size={16}
          className="shrink-0 text-muted transition-transform"
          style={{ transform: open ? 'rotate(90deg)' : 'none' }}
        />
        {title}
      </button>
      {open && (
        <div className="border-t px-4 py-3 text-[0.9rem] leading-relaxed text-muted [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
          {children}
        </div>
      )}
    </div>
  );
}
