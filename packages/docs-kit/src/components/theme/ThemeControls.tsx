'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { THEMES, THEME_STORAGE_KEY, MODE_STORAGE_KEY, DEFAULT_THEME } from '../../theme/themes';

export function ThemeControls() {
  const [theme, setTheme] = useState(DEFAULT_THEME);
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const el = document.documentElement;
    setTheme(el.getAttribute('data-theme') ?? DEFAULT_THEME);
    setMode(el.classList.contains('dark') ? 'dark' : 'light');
    setMounted(true);
  }, []);

  const applyTheme = (t: string) => {
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem(THEME_STORAGE_KEY, t);
    setTheme(t);
  };

  const toggleMode = () => {
    const next = mode === 'dark' ? 'light' : 'dark';
    document.documentElement.classList.toggle('dark', next === 'dark');
    localStorage.setItem(MODE_STORAGE_KEY, next);
    setMode(next);
  };

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1 rounded-full border p-0.5" title="Brand theme">
        {THEMES.map((t) => (
          <button
            key={t.id}
            onClick={() => applyTheme(t.id)}
            aria-label={`${t.label} theme`}
            className="flex size-5 items-center justify-center rounded-full transition-transform hover:scale-110"
            style={{ outline: mounted && theme === t.id ? '2px solid var(--brand)' : 'none', outlineOffset: 1 }}
          >
            <span className="size-3 rounded-full" style={{ background: t.swatch }} />
          </button>
        ))}
      </div>
      <button
        onClick={toggleMode}
        aria-label="Toggle dark mode"
        className="flex size-8 items-center justify-center rounded-md border text-muted transition-colors hover:text-fg"
      >
        {mounted && mode === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
      </button>
    </div>
  );
}
