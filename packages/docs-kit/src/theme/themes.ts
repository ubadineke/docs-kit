// Theme metadata used by the brand switcher UI. The actual token *values* live as CSS variables
// in globals.css (keyed on [data-theme="..."]) so they apply before JS and switch with one attribute.
export interface ThemeMeta {
  id: string;
  label: string;
  /** Swatch shown in the switcher — mirrors the CSS --brand for this theme. */
  swatch: string;
}

export const THEMES: ThemeMeta[] = [
  { id: 'indigo', label: 'Indigo', swatch: '#6366f1' },
  { id: 'aurora', label: 'Aurora', swatch: '#10b981' },
];

export const DEFAULT_THEME = THEMES[0].id;

export const THEME_STORAGE_KEY = 'docs-kit-theme';
export const MODE_STORAGE_KEY = 'docs-kit-mode'; // 'light' | 'dark'
