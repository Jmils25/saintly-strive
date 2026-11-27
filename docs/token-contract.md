# Token contract

The design tokens and component props are the **shared contract between Figma and code**.
Both tracks build against these names, so design and engineering can run in parallel without renaming later.

- Tokens: [`src/theme/tokens.ts`](../src/theme/tokens.ts)
- Component props: [`src/components/contract.ts`](../src/components/contract.ts)

## Naming rule

A Figma variable path maps to a token path by replacing `/` with `.`:

| Figma variable | Code |
|---|---|
| `color/brand/cyan` | `tokens.color.brand.cyan` |
| `color/text/highlight` | `tokens.color.text.highlight` |
| `space/4` | `tokens.space[4]` |
| `border/thick` | `tokens.border.thick` |

Figma component variant properties use the **same names and values** as React props:

| Figma | Code |
|---|---|
| `PixelButton` · `size=half` | `<PixelButton size="half" />` |
| `BrandTitle` · `size=compact`, `withLogo=false` | `<BrandTitle size="compact" withLogo={false} />` |

`state` (default / active / focus / pressed …) exists **only in Figma**, to draw each look.
In code, state comes from interaction — it is never passed as a prop.

## The pixel grid

Everything snaps to the art-pixel grid. Nothing is rounded.

| Token | Value | Meaning |
|---|---|---|
| `pixel.ui` | 2pt | One pixel of UI chrome — borders, notches, the press offset |
| `pixel.sprite` | 4pt | One pixel of sprite art (provisional) |
| `motion.pressOffset` | 2pt | §6's "1 pixel down, 1 pixel right" — one UI pixel, so it's visible on a 3× display |
| `corner.radius` | 0 | Always. Corners are notched (stair-stepped), never rounded |

Tests enforce that borders, notches, and the press offset are whole UI pixels.

## Color

Sampled from the reference mockups unless marked provisional:

| Token | Hex | Source |
|---|---|---|
| `bg.base` | `#020206` | Sampled — background |
| `bg.grid` | `#120A1B` | Sampled — grid lines |
| `bg.surface` | `#000000` | Tile and dialogue interiors |
| `brand.cyan` | `#00FFFF` | Spec §2 (renders `#00F9FE` in mockups) |
| `brand.yellow` | `#FDE30C` | Sampled — title, Cross |
| `brand.gold` | `#FBD907` | Sampled — logo stairs |
| `brand.amber` | `#E77803` | Sampled — stair shading |
| `brand.magenta` | `#E600D9` | Sampled — corner brackets |
| `brand.magentaDeep` | `#B60097` | Sampled — poster frame |
| `brand.red` | `#D62128` | Sampled — question mark, Carlo's sweater |
| `brand.blue` | `#0062CB` | Sampled — calendar header |
| `brand.lime` | `#39FF14` | **Provisional** — spec names it; no mockup uses it |
| `text.placeholder` | `#808080` | **Provisional** — see accessibility |
| `text.error` | `#FF5A5F` | **Provisional** — see accessibility |

### Accessibility

Every text token is tested for WCAG AA contrast (4.5:1) against the background. Two mockup colors fail:

| Color | Contrast on black | Fix |
|---|---|---|
| Placeholder gray `#585857` | 3.0:1 | Lightened to `#808080` (5.3:1) |
| Palette red `#D62128` (as text) | 2.95:1 | Error text uses `#FF5A5F` (6.8:1); palette red stays for art |

## Type

Font families are **pending** — they get chosen and tested in Figma at CP4. Sizes are provisional estimates from the mockups.
The `SAINTLY STRIVE` wordmark is an **image asset**, not a font.

## Motion

All animation is **stepped** — frame by frame, never eased — per §6's "avoid smooth cinematic fades."
The starburst is 5 frames. Under the OS Reduce Motion setting it becomes a hard cut (the full-screen flash is a photosensitivity concern).

## Changing a token

1. Change it in Figma *and* `tokens.ts` in the same step — never one without the other.
2. Run `npm run check`. The contrast and pixel-grid tests will catch regressions.
3. If it was provisional and is now settled, remove the `PROVISIONAL` marker.
