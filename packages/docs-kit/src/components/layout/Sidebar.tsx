'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useDocsConfig } from '../../config-context';
import clsx from 'clsx';

export function Sidebar() {
  const pathname = usePathname();
  const docsConfig = useDocsConfig();

  return (
    <nav className="thin-scroll sticky top-14 hidden h-[calc(100vh-3.5rem)] w-60 shrink-0 overflow-y-auto py-8 pr-4 md:block">
      {docsConfig.nav.map((group) => (
        <div key={group.group} className="mb-6">
          <p className="mb-2 px-2 text-[0.72rem] font-semibold uppercase tracking-wider text-muted">
            {group.group}
          </p>
          <ul className="space-y-0.5">
            {group.items.map((item) => {
              const href = `/docs/${item.slug}`;
              const active = pathname === href;
              return (
                <li key={item.slug}>
                  <Link
                    href={href}
                    className={clsx(
                      'block rounded-md px-2 py-1.5 text-[0.875rem] transition-colors',
                      active ? 'font-medium' : 'text-muted hover:text-fg',
                    )}
                    style={active ? { background: 'var(--brand-soft)', color: 'var(--brand)' } : undefined}
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
