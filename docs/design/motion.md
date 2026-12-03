# Motion

Motion confirms input or eases a change of state. It is short, uses ease-out, and never decorates. Hover is a hint, press is a confirmation, fades smooth an appearance.

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `--transition-fast` | 75ms | press scale (`:active`) |
| `--transition-normal` | 150ms | hover: color, filter, underline growth, button fill wipe, card image scale |
| `--transition-medium` | 200ms | zoom steps in the image viewer (`.zoom-stage__image[data-animate]`), a frequent action that 300ms made sluggish |
| `--transition-slow` | 300ms | appearances: image fade-in, overlays, lightbox, stagger |
| `--ease-out` | `cubic-bezier(0, 0, 0.2, 1)` | every transition (38 uses) |

`--transition-bounce`, `--ease-bounce`, `--ease-in` and `--ease-in-out` compile but nothing uses them. Do not use them. Why: ease-out starts fast, so the UI answers the input immediately; a bounce reads as playful and the rest of the site is not.

Animate only `transform`, `opacity`, `filter`, `color` and `background-size`. Never `transition: all`, never `width`, `height`, `margin` or `top`. Why: those five stay off the layout path and can't cause reflow.

## The three gates

**Hover** only fires where a pointer can hover. Without the gate, a tap leaves the element stuck in its hover state.

```css
@media (hover: hover) and (pointer: fine) {
  .button:hover { background-size: 100% 100%; }
}
```

**Transitions** only run for users who have not asked for reduced motion. The state change still happens; it just doesn't animate.

```css
@media (prefers-reduced-motion: no-preference) {
  .button {
    transition:
      background-size var(--transition-normal) var(--ease-out),
      color var(--transition-normal) var(--ease-out),
      transform var(--transition-fast) var(--ease-out);
  }
}
```

**Press** feedback fires on `:active` (press, not release) and applies to touch too. It lives inside the reduced-motion gate.

```css
@media (prefers-reduced-motion: no-preference) {
  .button:active { transform: scale(var(--press-scale-md)); }
}
```

## Press scale

| Token | Scale | Use |
| --- | --- | --- |
| `--press-scale-sm` | 0.985 | large surfaces: gallery tiles, masonry photos, project, collection and about cards |
| `--press-scale-md` | 0.97 | text-sized targets: buttons, links, nav, expand-button |
| `--press-scale-lg` | 0.96 | small round controls: `.round-button`, photo nav |

Nothing goes below 0.95; it reads as exaggerated. Why three steps: a bigger surface moves more pixels at the same scale, so it needs a smaller change.
## Hover effects in use

- Buttons: a fill wipes in from the left (`background-size` 0% → 100%), and the label color can change with it (actions.md).
- Text controls: color shifts from `--text-quiet` to `--text-ink`.
- Links: underline grows from 0 to 100% (`background-size`), 150ms.
- Project cards: the cover image scales to `1.02` inside `.project-card__media` (which clips it) on hover and `:focus-within`. The text never scales, so it stays crisp. The whole card takes `--press-scale-sm` on `:active`.
- List links (`.explore-list a`): `translateX(0.25rem)`. Keep the nudge in the `:hover:active` rule so the link doesn't slide back while pressed.

## Appearing content

- **Images** fade in when loaded: `opacity: 0` with `transition: opacity var(--transition-slow) var(--ease-out)`, revealed by `[data-state="loaded"]`. Wrap it in `@media (scripting: enabled)` so no-JS users still see the image. `img[data-state="error"]` stays visible. Exception: the first row of project cards (`data-priority`) skips the fade, because it is the page's largest paint.
- **Stagger**: children get `--i` (1, 2, 3) and `animation-delay: calc(var(--i, 0) * 60ms)`, `--transition-slow`, `translateY(0.5rem)` to none. The LCP element (the h1) is never staggered. Reduced motion keeps the fade and drops the slide.
- **Video** (`.gallery-video`, the `video` block in `projects.ts`): never autoplays. It ships `controls`, `muted`, `playsinline`, `preload="none"` and a poster, so motion only starts when the reader presses play. Why: autoplaying video is decorative motion and ignores `prefers-reduced-motion`.
- **Overlays** (`dialog`, lightbox): fade the backdrop and settle the image from `scale(0.96)` over `--transition-slow`; use `@starting-style` and `allow-discrete` on `display` and `overlay` so the exit animates too. Put the entrance transform on `.zoom-stage__frame`, never the image: the image's own transform carries zoom and pan.

## Should this animate?

```
Does it respond to input the user just made (press, hover, focus)?
 ├── Yes → transition it. Hover in --transition-normal, press in --transition-fast.
 └── No
      ├── Is it content appearing (image load, overlay open)? → --transition-slow, opacity first
      └── Default → don't animate it. Decorative motion is a bug here.
```

```css
/* Correct: gated, ease-out, tokens, transform only */
@media (prefers-reduced-motion: no-preference) {
  .press { transition: transform var(--transition-fast) var(--ease-out); }
  .press:active { transform: scale(var(--press-scale-md)); }
}

/* Incorrect: ungated, layout property, raw values, bounce, below the 0.95 floor */
.card { transition: all 300ms ease-in-out; }
.card:hover { margin-top: -4px; }
.card:active { transform: scale(0.9); transition-timing-function: var(--ease-bounce); }
```
