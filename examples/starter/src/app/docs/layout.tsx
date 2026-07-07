import { Sidebar } from 'docs-kit';

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex max-w-[90rem] gap-8 px-4 md:px-6">
      <Sidebar />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
