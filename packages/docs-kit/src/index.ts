// Client-safe entry: types, config context, UI components, theming. Import from here in any component.
// Server-only helpers (MDX compile, fs content reads) live in "docs-kit/server".

export type { DocsConfig, NavItem, NavGroup } from './config';
export { flatNav, getPrevNext } from './config';
export { DocsConfigProvider, useDocsConfig } from './config-context';

export { mdxComponents } from './components/mdx-components';
export { TopBar } from './components/layout/TopBar';
export { Sidebar } from './components/layout/Sidebar';
export { TableOfContents } from './components/layout/TableOfContents';
export { Pagination } from './components/layout/Pagination';
export { Search } from './components/search/Search';
export { ThemeControls } from './components/theme/ThemeControls';
export { themeScript } from './components/theme/theme-script';
export { THEMES, DEFAULT_THEME } from './theme/themes';
export { ApiPlayground } from './api-playground';

export type { TocEntry } from './lib/toc';
export { getToc } from './lib/toc';
