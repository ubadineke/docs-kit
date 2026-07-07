import { Children, isValidElement, type ReactElement, type ReactNode } from 'react';

interface StepProps {
  title: string;
  children: ReactNode;
}

// Marker: Steps reads its props. Rendering it standalone just passes content through.
export function Step({ children }: StepProps) {
  return <>{children}</>;
}

export function Steps({ children }: { children: ReactNode }) {
  const steps = Children.toArray(children).filter(isValidElement) as ReactElement<StepProps>[];
  return (
    <div className="my-6">
      {steps.map((s, i) => (
        <div key={i} className="relative flex gap-4 pb-6 last:pb-0">
          {i < steps.length - 1 && (
            <span className="absolute left-[0.9rem] top-8 bottom-0 w-px" style={{ background: 'var(--border)' }} />
          )}
          <span
            className="z-10 flex size-7 shrink-0 items-center justify-center rounded-full text-[0.8rem] font-semibold"
            style={{ background: 'var(--brand-soft)', color: 'var(--brand)' }}
          >
            {i + 1}
          </span>
          <div className="min-w-0 flex-1 pt-0.5">
            <p className="text-[0.98rem] font-semibold text-fg">{s.props.title}</p>
            <div className="mt-1.5 text-[0.92rem] [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
              {s.props.children}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
