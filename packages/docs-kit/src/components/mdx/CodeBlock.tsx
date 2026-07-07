'use client';

import {
  Children,
  cloneElement,
  isValidElement,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react';
import { Copy, Check } from 'lucide-react';

// ── Extract the optional title (from ```lang filename) and the <pre> from a rehype-pretty-code figure.
function parseFigure(children: ReactNode): { title: string | null; pre: ReactNode } {
  const kids = Children.toArray(children);
  let title: string | null = null;
  let pre: ReactNode = null;
  for (const k of kids) {
    if (!isValidElement(k)) continue;
    const props = k.props as Record<string, unknown>;
    if (props['data-rehype-pretty-code-title'] !== undefined) {
      title = typeof props.children === 'string' ? props.children : String(props.children ?? '');
    } else {
      pre = k;
    }
  }
  if (!pre) pre = kids.find(isValidElement) ?? null;
  return { title, pre };
}

function CopyButton({ getText }: { getText: () => string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard.writeText(getText()).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 1400);
        });
      }}
      aria-label="Copy code"
      className="flex size-7 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface hover:text-fg"
    >
      {copied ? <Check size={14} className="text-brand" /> : <Copy size={14} />}
    </button>
  );
}

/** A single code block: header (optional filename + language) with a copy button, then the code. */
export function CodeFigure({
  children,
  hideChrome = false,
  ...rest
}: {
  children?: ReactNode;
  hideChrome?: boolean;
} & Record<string, unknown>) {
  const ref = useRef<HTMLDivElement>(null);
  const { title, pre } = parseFigure(children);
  const lang = (rest['data-language'] as string) || '';
  const getText = () => ref.current?.innerText ?? '';

  return (
    <figure className={hideChrome ? 'overflow-hidden' : 'my-5 overflow-hidden rounded-[var(--radius)] border bg-surface'}>
      {!hideChrome && (
        <figcaption className="flex items-center justify-between border-b px-3.5 py-2 text-[0.78rem]">
          <span className="font-mono text-muted">{title ?? lang ?? 'code'}</span>
          <CopyButton getText={getText} />
        </figcaption>
      )}
      <div ref={ref} className="overflow-x-auto px-1 py-3 text-[0.85rem] [&_pre]:bg-transparent! [&_pre]:px-3 [&_code]:font-mono">
        {pre}
      </div>
    </figure>
  );
}

interface FigureLike {
  props: { children?: ReactNode; [k: string]: unknown };
}

/** Groups several code blocks into a tabbed panel; tab labels come from each block's filename/lang. */
export function CodeGroup({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(0);
  const blocks = Children.toArray(children).filter(isValidElement) as unknown as FigureLike[];
  if (!blocks.length) return null;

  const labelFor = (b: FigureLike, i: number) => {
    const { title } = parseFigure(b.props.children);
    return title || (b.props['data-language'] as string) || `Tab ${i + 1}`;
  };

  return (
    <div className="my-5 overflow-hidden rounded-[var(--radius)] border bg-surface">
      <div className="flex gap-1 overflow-x-auto border-b px-2 pt-2">
        {blocks.map((b, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className="whitespace-nowrap rounded-t-md px-3 py-1.5 font-mono text-[0.78rem] transition-colors"
            style={{
              color: i === active ? 'var(--brand)' : 'var(--muted)',
              boxShadow: i === active ? 'inset 0 -2px 0 0 var(--brand)' : 'none',
            }}
          >
            {labelFor(b, i)}
          </button>
        ))}
      </div>
      {cloneElement(blocks[active] as unknown as ReactElement<{ hideChrome?: boolean }>, { hideChrome: true })}
    </div>
  );
}
