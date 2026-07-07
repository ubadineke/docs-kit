import type { Metadata } from 'next';
import './globals.css';
import 'docs-kit/styles.css';
import { DocsConfigProvider, TopBar, themeScript } from 'docs-kit';
import { fontVariables } from '@/theme/fonts';
import { docsConfig } from '../../docs.config';

export const metadata: Metadata = {
  title: { default: docsConfig.name, template: `%s · ${docsConfig.name}` },
  description: docsConfig.description,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="indigo" suppressHydrationWarning className={`${fontVariables} h-full`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full">
        <DocsConfigProvider config={docsConfig}>
          <TopBar />
          <main>{children}</main>
        </DocsConfigProvider>
      </body>
    </html>
  );
}
