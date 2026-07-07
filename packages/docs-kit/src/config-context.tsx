'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type { DocsConfig } from './config';

const Ctx = createContext<DocsConfig | null>(null);

// The consumer wraps its app in this (passing its own docs.config); client components read it via hook.
export function DocsConfigProvider({ config, children }: { config: DocsConfig; children: ReactNode }) {
  return <Ctx.Provider value={config}>{children}</Ctx.Provider>;
}

export function useDocsConfig(): DocsConfig {
  const c = useContext(Ctx);
  if (!c) throw new Error('useDocsConfig must be used within <DocsConfigProvider>');
  return c;
}
