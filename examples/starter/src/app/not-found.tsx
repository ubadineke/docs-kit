import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md px-6 py-32 text-center">
      <p className="text-[0.8rem] font-semibold uppercase tracking-wider" style={{ color: 'var(--brand)' }}>404</p>
      <h1 className="mt-2 text-2xl font-bold text-fg">Page not found</h1>
      <p className="mt-2 text-muted">That page doesn’t exist or was moved.</p>
      <Link
        href="/docs/introduction"
        className="mt-6 inline-block rounded-lg px-5 py-2.5 text-[0.9rem] font-medium"
        style={{ background: 'var(--brand)', color: 'var(--brand-contrast)' }}
      >
        Back to docs
      </Link>
    </div>
  );
}
