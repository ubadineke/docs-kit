import { DEFAULT_THEME, THEME_STORAGE_KEY, MODE_STORAGE_KEY } from '../../theme/themes';

// Runs before first paint (injected in <head>) to set the brand + light/dark on <html>, so there's
// no flash of the wrong theme. Kept as a stringified IIFE — it cannot import at runtime.
export const themeScript = `(function(){try{
  var t = localStorage.getItem('${THEME_STORAGE_KEY}') || '${DEFAULT_THEME}';
  var m = localStorage.getItem('${MODE_STORAGE_KEY}');
  if(!m){ m = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; }
  var el = document.documentElement;
  el.setAttribute('data-theme', t);
  if(m === 'dark') el.classList.add('dark');
}catch(e){}})();`;
