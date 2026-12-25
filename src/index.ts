export interface LunoTheme {
  name: string;
  label: string;
  description: string;
  dark: boolean;
  /** Page, toolbar and accent colors, for drawing a theme picker. */
  swatch: [string, string, string];
}

export const themes = [
  { name: 'aurora', label: 'Aurora', description: 'Airy light with an indigo accent line', dark: false, swatch: ['#ffffff', '#faf9ff', '#5b4bdb'] },
  { name: 'midnight', label: 'Midnight', description: 'Deep navy for night writing', dark: true, swatch: ['#0f172a', '#131d33', '#38bdf8'] },
  { name: 'paper', label: 'Paper', description: 'Warm serif, editorial', dark: false, swatch: ['#fbf7ee', '#f3ecdb', '#8a4b1f'] },
  { name: 'nord', label: 'Nord', description: 'Snow and frost blues', dark: false, swatch: ['#eceff4', '#3b4252', '#88c0d0'] },
  { name: 'forest', label: 'Forest', description: 'Mossy dark greens, organic shape', dark: true, swatch: ['#13211b', '#1a2d24', '#8fd694'] },
  { name: 'sakura', label: 'Sakura', description: 'Soft pink with pill buttons', dark: false, swatch: ['#fffafb', '#ffeef3', '#c2306a'] },
  { name: 'brutalist', label: 'Brutalist', description: 'Thick lines and hard shadows', dark: false, swatch: ['#ffffff', '#ffdd00', '#0a0a0a'] },
  { name: 'glass', label: 'Glass', description: 'Frosted panels on a colour wash', dark: false, swatch: ['#c7d2fe', '#fbcfe8', '#3b4cca'] },
  { name: 'terminal', label: 'Terminal', description: 'Green phosphor, monospaced', dark: true, swatch: ['#050805', '#0a120a', '#7cfc8a'] },
  { name: 'contrast', label: 'High contrast', description: 'For low vision', dark: true, swatch: ['#000000', '#ffffff', '#ffee00'] },
] as const satisfies readonly LunoTheme[];

export type ThemeName = (typeof themes)[number]['name'];

/** Accepts an editor instance or any element. Import the theme's CSS as well. */
export function applyTheme(target: HTMLElement | { element: HTMLElement }, name: ThemeName | null): void {
  const element = 'element' in target ? target.element : target;
  if (name) element.setAttribute('data-luno-theme', name);
  else element.removeAttribute('data-luno-theme');
}
