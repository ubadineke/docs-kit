'use client';

import { Children, isValidElement, useState, type ReactElement, type ReactNode } from 'react';

interface TabProps {
  title: string;
  children: ReactNode;
}

export function Tab({ children }: TabProps) {
  return <>{children}</>;
}

export function Tabs({ children }: { children: ReactNode }) {
  const tabs = Children.toArray(children).filter(isValidElement) as ReactElement<TabProps>[];
  const [active, setActive] = useState(0);

  if (!tabs.length) return null;

  return (
    <div className="my-5 overflow-hidden rounded-[var(--radius)] border">
      <div className="flex gap-1 border-b bg-surface px-2 pt-2">
        {tabs.map((t, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className="relative rounded-t-md px-3 py-1.5 text-[0.85rem] font-medium transition-colors"
            style={{
              color: i === active ? 'var(--brand)' : 'var(--muted)',
              boxShadow: i === active ? 'inset 0 -2px 0 0 var(--brand)' : 'none',
            }}
          >
            {t.props.title}
          </button>
        ))}
      </div>
      <div className="px-4 py-3 text-[0.92rem] [&>*:first-child]:mt-0 [&>*:last-child]:mb-0 [&_figure]:my-0 [&_figure]:border-0">
        {tabs[active]}
      </div>
    </div>
  );
}
