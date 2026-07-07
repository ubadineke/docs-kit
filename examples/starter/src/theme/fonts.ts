import { Inter, Sora, JetBrains_Mono } from 'next/font/google';

// Two display families prove per-brand typography: Plinth → Inter, Aurora → Sora.
// Each is exposed as a CSS variable; a theme's --font-sans points at one of them.
export const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
export const sora = Sora({ subsets: ['latin'], variable: '--font-sora', display: 'swap' });
export const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap' });

export const fontVariables = `${inter.variable} ${sora.variable} ${jetbrains.variable}`;
