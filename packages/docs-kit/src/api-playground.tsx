'use client';

import dynamic from 'next/dynamic';
import '@scalar/api-reference-react/style.css';

// Scalar needs the browser; load it client-only to avoid SSR window access.
const ApiReference = dynamic(
  () => import('@scalar/api-reference-react').then((m) => m.ApiReferenceReact),
  {
    ssr: false,
    loading: () => <div className="px-6 py-20 text-center text-muted">Loading API reference…</div>,
  },
);

export function ApiPlayground({ specUrl }: { specUrl: string }) {
  return (
    <div className="min-h-[calc(100vh-3.5rem)]">
      <ApiReference configuration={{ url: specUrl }} />
    </div>
  );
}
