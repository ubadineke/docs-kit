import type { ReactNode } from 'react';

// Grid wrapper around <Card>s. cols is honored on wider screens, collapses to one column on mobile.
export function CardGroup({ cols = 2, children }: { cols?: number; children: ReactNode }) {
  return (
    <div
      className="my-5 grid grid-cols-1 gap-3 sm:[grid-template-columns:var(--cols)] [&>*]:my-0"
      style={{ ['--cols' as string]: `repeat(${cols}, minmax(0, 1fr))` }}
    >
      {children}
    </div>
  );
}

// Vertical spacing wrapper around a set of <Accordion>s.
export function AccordionGroup({ children }: { children: ReactNode }) {
  return <div className="my-5 space-y-2 [&>*]:my-0">{children}</div>;
}
