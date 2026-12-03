# Colors

The site is light only. `dark.json` compiles to a `[data-mode="dark"]` block, but nothing in `src/` sets that attribute and `variables.css` sets `color-scheme: light`. Do not add `prefers-color-scheme` or `light-dark()` styles.

## Which layer is allowed

Blocks use layers 1-3. Layer 4 is the footer only. Never use a primitive or a raw value anywhere else.

| Layer | Tokens | Defined in |
| --- | --- | --- |
| 1. Page | `--background-light`, `--text-ink`, `--text-quiet`, `--scrim`, `--image-edge` | `global/variables.css` |
| 2. Brand | `--color-brand-primary`, `--color-brand-light`, `--color-brand-lichen`, `--color-interactive-fill-default`, `--color-interactive-fill-hover`, `--color-interactive-text-default`. `--color-brand-paper` is reached through `--background-light`; `--color-brand-moss` through `--color-interactive-fill-hover`; `--color-brand-deep` and `--color-brand-mist` only through the footer tokens | `design-tokens/colors.json` |
| 3. Neutral semantic | `--color-fill-loud`, `--color-on-loud`, `--color-fill-normal`, `--color-decorative-stroke`, `--color-surface-border`, `--color-text-placeholder` | `design-tokens/colors.json` |
| 4. Footer surface | `--foot-surface`, `--foot-text`, `--foot-link`, `--foot-link-hover` | `blocks/site-foot.css` only |

Values, all defined as `color.brand.*` in `colors.json`:

| Token | Value | Used for |
| --- | --- | --- |
| `--color-brand-primary` (pine) | `#1f3a2c` | `--text-ink`, logo, skip link fill, the default button's edge. 10.8:1 on the page |
| `--color-brand-paper` | `#eef0e9` | `--background-light`, footer links |
| `--color-brand-lichen` | `#cfdc8a` | `--color-interactive-fill-default` (default button, `ins`), `secondary` and `border` button hover fill, footer link hover |
| `--color-brand-moss` | `oklch(0.8 0.15 116)` | `--color-interactive-fill-hover`: the default button's hover fill. Lichen's hue, lower L and more chroma; pine on it is 6.8:1 |
| `--color-brand-deep` | `#142a1f` | `--foot-surface` |
| `--color-brand-mist` | `#b3c4b7` | `--foot-text`, 8.3:1 on the footer |
| `--color-brand-light` | `#ffffff` | text on the pine fill (skip link) |

`--text-quiet` is the ink mixed 85% toward the page, about 7:1 on the page color.

Lichen and moss are for pressable things, plus one exception: the `ins` highlight, which uses the lichen fill with pine text. A default button is pine text on lichen (8.4:1), and on moss when hovered (6.8:1). The lichen fill is close to the page in luminance (1.3:1), so the default button has a pine edge to hold its shape. Do not set body text, headings or rules in lichen.

Brand colors added from now on are written in oklch, like moss. The first five (pine, paper, lichen, deep, mist) are hex and stay hex until someone converts them on purpose.

The status groups (`--color-accent-*`, `-success-*`, `-warning-*`, `-error-*`, `-info-*`) compile, but no screen uses them: the site has no alerts or forms. Do not reach for one. If a feature needs a status color, add the component to these docs first.

## What text color do I use?

```
Is it on the deep pine footer?
 ├── Yes → inherit --foot-text; links --foot-link, hover --foot-link-hover (site-foot.css owns this)
 └── No
      ├── Is it on the lichen fill (default button)?
      │    └── Yes → var(--color-interactive-text-default) via .button
      ├── Is it on the pine fill (skip link)?
      │    └── Yes → var(--color-brand-light)
      ├── Is it secondary: caption, metadata, summary, count?
      │    └── Yes → var(--text-quiet)
      └── Default → inherit. body already sets var(--text-ink); do not restate it.
```

## What background do I use?

```
Is it the page itself? → inherit (body sets var(--background-light))
Is it the footer? → var(--foot-surface)
Is it the default button? → var(--color-interactive-fill-default) via .button
Is it the secondary or border button? → transparent; the hover wipe is lichen, via .button
Is it a control floating over a photo? → var(--background-light) (.round-button)
Is it behind a full-screen image? → var(--scrim)
Anything else → no background.
```

Content blocks (cards, figures, tags, sections) have no background. They are separated by space and strokes, not fills. Why: the page is one flat sheet of paper; a fill reads as a different material.

## Rules

- **Quiet text is `--text-quiet`, never opacity.** Opacity gives 3.5-4.4:1 on the page color; the token gives about 5:1. The only opacity dims are prose link hover (`0.7`) and `.end-mark` (`0.8`).
- **Strokes use `--stroke` or `--stroke-solid`** (surfaces.md), which already point at `--color-decorative-stroke`. Do not reference the token directly.
- **Focus ring color is `--focus-color`**, black by default and white on dark surfaces. Do not use the `--focus-ring-*` tokens: they compile to pink and nothing uses them.

```css
/* Correct: expand-button.css */
.expand-button { color: var(--text-quiet); }
.expand-button:hover { color: var(--text-ink); }

/* Incorrect: a primitive, a raw value, and opacity-as-quiet */
.expand-button { color: var(--color-neutral-600); }
.expand-button { color: #1f3a2c; }
.expand-button { opacity: 0.6; }
```
