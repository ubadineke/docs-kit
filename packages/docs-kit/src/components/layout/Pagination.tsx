import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { NavItem } from '../../config';

export function Pagination({ prev, next }: { prev: NavItem | null; next: NavItem | null }) {
  return (
    <div className="mt-14 grid grid-cols-2 gap-4 border-t pt-6">
      {prev ? (
        <Link
          href={`/docs/${prev.slug}`}
          className="group flex flex-col items-start rounded-[var(--radius)] border px-4 py-3 transition-colors hover:border-brand"
        >
          <span className="flex items-center gap-1 text-[0.75rem] text-muted"><ArrowLeft size={13} /> Previous</span>
          <span className="mt-0.5 text-[0.92rem] font-medium text-fg group-hover:text-brand">{prev.title}</span>
        </Link>
      ) : <span />}
      {next ? (
        <Link
          href={`/docs/${next.slug}`}
          className="group flex flex-col items-end rounded-[var(--radius)] border px-4 py-3 text-right transition-colors hover:border-brand"
        >
          <span className="flex items-center gap-1 text-[0.75rem] text-muted">Next <ArrowRight size={13} /></span>
          <span className="mt-0.5 text-[0.92rem] font-medium text-fg group-hover:text-brand">{next.title}</span>
        </Link>
      ) : <span />}
    </div>
  );
}
