'use client';

import Link from 'next/link';
import { SquareArrowOutUpRight } from 'lucide-react';
import { useDocsConfig } from '../../config-context';
import { Search } from '../search/Search';
import { ThemeControls } from '../theme/ThemeControls';

export function TopBar() {
  const docsConfig = useDocsConfig();
  return (
    <header className="sticky top-0 z-50 border-b bg-bg/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-[90rem] items-center gap-4 px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 text-[0.95rem] font-semibold text-fg">
          <span style={{ color: 'var(--brand)' }}>{docsConfig.logo.emoji}</span>
          {docsConfig.logo.text}
        </Link>
        <nav className="ml-3 hidden items-center gap-4 text-[0.85rem] text-muted md:flex">
          <Link href="/docs/introduction" className="transition-colors hover:text-fg">Docs</Link>
          {docsConfig.apiReference && (
            <Link href="/api-reference" className="transition-colors hover:text-fg">API</Link>
          )}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <Search />
          <ThemeControls />
          {docsConfig.social?.github && (
            <a
              href={docsConfig.social.github}
              target="_blank"
              rel="noreferrer"
              className="text-muted transition-colors hover:text-fg"
              aria-label="GitHub"
            >
              <SquareArrowOutUpRight size={16} />
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
