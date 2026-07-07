import type { ReactNode } from 'react';

// Documents a single field/parameter. Serves both Mintlify <ParamField> and <ResponseField>:
// a name, an optional type, required/default badges, and a description body.
export function Field({
  name,
  path,
  query,
  body,
  type,
  required,
  default: def,
  children,
}: {
  name?: string;
  path?: string;
  query?: string;
  body?: string;
  type?: string;
  required?: boolean;
  default?: string;
  children?: ReactNode;
}) {
  const label = name ?? path ?? query ?? body ?? '';
  return (
    <div className="border-t py-3 first:border-t-0">
      <div className="flex flex-wrap items-center gap-2 font-mono text-[0.82rem]">
        <span className="font-semibold text-fg">{label}</span>
        {type && <span className="text-muted">{type}</span>}
        {required && (
          <span className="rounded px-1.5 py-0.5 text-[0.68rem] font-medium" style={{ background: 'var(--brand-soft)', color: 'var(--brand)' }}>
            required
          </span>
        )}
        {def !== undefined && <span className="text-muted">default: {def}</span>}
      </div>
      {children && (
        <div className="mt-1.5 text-[0.9rem] leading-relaxed text-muted [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
          {children}
        </div>
      )}
    </div>
  );
}

export const ParamField = Field;
export const ResponseField = Field;
