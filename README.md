<p align="center">
  <img src="assets/logo.svg" width="112" alt="Luno Editor logo">
</p>

<h1 align="center">Luno Editor Themes</h1>

<p align="center">
  <strong>Ten looks for <a href="https://github.com/lunoeditor/luno-editor">Luno Editor</a>. One line to switch.</strong><br>
  Each theme changes shape, type and layout as well as color.
</p>

<p align="center">
  <a href="https://github.com/lunoeditor/luno-editor-theme/actions/workflows/ci.yml"><img src="https://github.com/lunoeditor/luno-editor-theme/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/luno-editor-theme"><img src="https://img.shields.io/npm/v/luno-editor-theme.svg" alt="npm version"></a>
  <img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT license">
  <img src="https://img.shields.io/badge/themes-10-5b4bdb.svg" alt="10 themes">
  <img src="https://img.shields.io/badge/pure-CSS-1572b6.svg" alt="Pure CSS">
</p>

<p align="center">
  <a href="https://lunoeditor.github.io/luno-editor/"><strong>Live demo</strong></a> ·
  <a href="./CHANGELOG.md">Changelog</a> ·
  <a href="./CONTRIBUTING.md">Contributing</a> ·
  <a href="./SECURITY.md">Security</a>
</p>

---

## The collection

| Theme | Mode | Character |
| --- | --- | --- |
| `aurora` | Light | Airy, with an indigo to teal accent line |
| `midnight` | Dark | Deep navy for night writing |
| `paper` | Light | Warm serif, centred toolbar, editorial rules |
| `nord` | Light | Snow page, frost blues, dark toolbar |
| `forest` | Dark | Mossy greens with leaf-shaped corners |
| `sakura` | Light | Soft pink with pill buttons |
| `brutalist` | Light | Thick black lines, hard shadows, loud yellow |
| `glass` | Light | Frosted panels over a color wash |
| `terminal` | Dark | Green phosphor, monospaced, square |
| `contrast` | Dark | High contrast with heavy focus rings |

**Readable by design:** in every theme, body text, muted text, links and accent buttons are tested to meet the WCAG AA contrast ratio of 4.5:1.

## Gallery

| Aurora | Midnight |
| --- | --- |
| ![Aurora theme](assets/screenshots/aurora.png) | ![Midnight theme](assets/screenshots/midnight.png) |
| **Paper** | **Nord** |
| ![Paper theme](assets/screenshots/paper.png) | ![Nord theme](assets/screenshots/nord.png) |
| **Forest** | **Sakura** |
| ![Forest theme](assets/screenshots/forest.png) | ![Sakura theme](assets/screenshots/sakura.png) |
| **Brutalist** | **Glass** |
| ![Brutalist theme](assets/screenshots/brutalist.png) | ![Glass theme](assets/screenshots/glass.png) |
| **Terminal** | **High contrast** |
| ![Terminal theme](assets/screenshots/terminal.png) | ![High contrast theme](assets/screenshots/contrast.png) |

## Install

```bash
npm install luno-editor luno-editor-theme
```

## Use

```ts
import { LunoEditor } from 'luno-editor';
import 'luno-editor/style.css';
import 'luno-editor-theme/midnight.css'; // or 'luno-editor-theme/all.css'

new LunoEditor('#editor', { theme: 'midnight' });
```

### Switch at runtime

```ts
import { applyTheme, themes } from 'luno-editor-theme';
import 'luno-editor-theme/all.css';

applyTheme(editor, 'paper');  // an editor instance or any element
applyTheme(editor, null);     // back to the default look

themes.forEach(({ name, label, dark, swatch }) => {
  // build your own theme picker
});
```

### Style published content

The same theme can dress the HTML you publish:

```html
<article class="luno-content" data-luno-theme="paper">
  <!-- output of editor.getData() -->
</article>
```

Load `luno-editor/style.css` and the theme's stylesheet on that page.

## Make your own

A theme is a block of CSS variables. Override only what you need.

```css
.luno[data-luno-theme='ocean'] {
  --luno-bg: #f4fbff;
  --luno-fg: #0b2a3c;
  --luno-accent: #0369a1;
  --luno-accent-fg: #ffffff;
  --luno-toolbar-bg: #e0f2fe;
  --luno-active-bg: #bae6fd;
  --luno-radius: 16px;
  --luno-content-font: Cambria, serif;
}
```

```ts
editor.setTheme('ocean');
```

| Group | Variables (prefix `--luno-`) |
| --- | --- |
| Surfaces | `bg` `fg` `muted` `border` `toolbar-bg` `toolbar-fg` `popover-bg` |
| Interaction | `accent` `accent-fg` `hover-bg` `active-bg` `active-fg` |
| Shape | `radius` `button-radius` `shadow` `min-height` |
| Type | `font` `content-font` `mono-font` |
| Content | `link` `code-bg` `quote-border` `table-border` `table-header-bg` `match-bg` `match-current-bg` |

## Development

```bash
npm install
npm run build
npm run typecheck
npm test
```

Releasing: bump `version` in `package.json`, then publish a GitHub release. The `Publish to npm` workflow uses [npm trusted publishing](https://docs.npmjs.com/trusted-publishers), so no token is stored. Add this repository and `publish.yml` as a trusted publisher in the package settings on npm, and allow `npm publish`.

## License

[MIT](./LICENSE)
