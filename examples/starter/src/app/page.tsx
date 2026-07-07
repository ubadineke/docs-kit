import Link from 'next/link';
import { docsConfig } from '../../docs.config';

const FEATURES = [
  { emoji: '🎨', title: 'Own every pixel', body: 'Fonts and colors flow from tokens — rebrand without touching the engine.' },
  { emoji: '⌘', title: 'Smart search', body: 'Typo-tolerant in-browser search. Press ⌘K anywhere.' },
  { emoji: '🧩', title: 'Detachable', body: 'One installable engine; drop it into any project with content + a config.' },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center sm:py-32">
      <span
        className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[0.78rem] font-medium"
        style={{ color: 'var(--brand)', background: 'var(--brand-soft)', borderColor: 'transparent' }}
      >
        ✦ A docs engine you own
      </span>
      <h1 className="mt-6 text-4xl font-bold tracking-tight text-fg sm:text-5xl">{docsConfig.name}</h1>
      <p className="mx-auto mt-4 max-w-xl text-[1.05rem] leading-relaxed text-muted">{docsConfig.description}</p>

      <div className="mt-8 flex items-center justify-center gap-3">
        <Link
          href="/docs/introduction"
          className="inline-flex items-center gap-1.5 rounded-lg px-5 py-2.5 text-[0.9rem] font-medium"
          style={{ background: 'var(--brand)', color: 'var(--brand-contrast)' }}
        >
          Read the docs →
        </Link>
        <Link
          href="/api-reference"
          className="inline-flex items-center gap-1.5 rounded-lg border px-5 py-2.5 text-[0.9rem] font-medium text-fg transition-colors hover:border-brand"
        >
          API Reference
        </Link>
      </div>

      <div className="mt-16 grid gap-4 text-left sm:grid-cols-3">
        {FEATURES.map((f) => (
          <div key={f.title} className="rounded-[var(--radius)] border bg-surface p-4">
            <div className="text-lg">{f.emoji}</div>
            <h3 className="mt-2 text-[0.95rem] font-semibold text-fg">{f.title}</h3>
            <p className="mt-1 text-[0.85rem] leading-relaxed text-muted">{f.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
