/// <reference types="node" />
import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { themes } from '../src';

const folder = new URL('../themes/', import.meta.url);
const css = (file: string) => readFileSync(new URL(file, folder), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

function contrast(a: string, b: string) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light! + 0.05) / (dark! + 0.05);
}

describe('themes', () => {
  it('ships ten, each with a stylesheet listed in all.css', () => {
    expect(themes).toHaveLength(10);
    const files = readdirSync(folder).filter((f) => f !== 'all.css').sort();
    expect(files).toEqual(themes.map((t) => `${t.name}.css`).sort());
    for (const { name } of themes) expect(css('all.css')).toContain(`./${name}.css`);
  });

  it.each(themes.map((t) => t.name))('%s only styles itself', (name) => {
    const selectors = css(`${name}.css`)
      .split('}')
      .map((rule) => rule.split('{')[0]!.trim())
      .filter(Boolean)
      // Commas inside :is(...) do not separate selectors.
      .flatMap((rule) => rule.split(/,(?![^(]*\))/));
    for (const selector of selectors) expect(selector).toContain(`[data-luno-theme='${name}']`);
  });

  it.each(themes.map((t) => t.name))('%s is readable (WCAG AA)', (name) => {
    const source = css(`${name}.css`);
    const color = (variable: string) => {
      const value = new RegExp(`--luno-${variable}: (#[0-9a-f]{6});`).exec(source)?.[1];
      expect(value, `--luno-${variable}`).toBeDefined();
      return value!;
    };
    for (const [text, background] of [
      ['fg', 'bg'],
      ['muted', 'bg'],
      ['link', 'bg'],
      ['accent-fg', 'accent'],
    ]) {
      expect(contrast(color(text!), color(background!)), `${text} on ${background}`).toBeGreaterThanOrEqual(4.5);
    }
  });
});
