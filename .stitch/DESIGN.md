---
name: Cédric Moore
colors:
  background: '#0a0a0a'
  on-background: '#ffffff'
  surface: '#0a0a0a'
  surface-dim: '#0a0a0a'
  surface-bright: '#262626'
  surface-container-lowest: '#0a0a0a'
  surface-container-low: '#101010'
  surface-container: '#171717'
  surface-container-high: '#1c1c1c'
  surface-container-highest: '#262626'
  surface-variant: '#1c1c1c'
  on-surface: '#fafafa'
  on-surface-variant: '#a1a1a1'
  outline: '#666666'
  outline-variant: '#262626'
  primary: '#262626'
  on-primary: '#a1a1a1'
  primary-container: '#171717'
  on-primary-container: '#fafafa'
  secondary: '#1d84f5'
  on-secondary: '#ffffff'
  tertiary: '#fde68a'
  on-tertiary: '#3a2e04'
  error: '#ff6467'
  on-error: '#0a0a0a'
typography:
  display-lg:
    fontFamily: '"Suisse Works", ui-serif, Georgia, serif'
    fontSize: 48px
    fontWeight: '400'
    lineHeight: 52.8px
    letterSpacing: -0.035em
  headline-md:
    fontFamily: '"Suisse Intl", ui-sans-serif, system-ui, sans-serif'
    fontSize: 20px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: -0.025em
  body-base:
    fontFamily: '"Suisse Intl", ui-sans-serif, system-ui, sans-serif'
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: '0'
  body-sm:
    fontFamily: '"Suisse Intl", ui-sans-serif, system-ui, sans-serif'
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: '0'
  label-mono:
    fontFamily: '"Suisse Intl Mono", "Suisse Intl Mono Box", ui-monospace, SFMono-Regular, Menlo, monospace'
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
    letterSpacing: '0'
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 48px
  4xl: 64px
  5xl: 80px
  container-max: 672px
---

# Design System: Cédric Moore (`cedric.design`)

> **Extraction Source:** Live rendered page (`https://cedric.design/`) via headless Chrome computed styles and visual screenshot inspection. Dimensions not exposed in a single static render (hover/focus states, responsive breakpoints, and form validation states) are marked as unknown.

## 1. Visual Theme & Atmosphere

The visual language is an **editorial, nocturnal monochrome** built around a deep obsidian canvas (`#0a0a0a`) and a tightly constrained single-column reading measure (`672px`). Rather than relying on heavy gradients, drop shadows, or saturated brand washes, the interface achieves hierarchy through **typographic contrast**—pairing a refined literary serif (`Suisse Works`) for the hero statement with crisp Swiss grotesque sans (`Suisse Intl`) and technical monospace (`Suisse Intl Mono`) for slash-prefixed section keys (`/does`, `/origin`, `/runs`, `/now`, `/newsletter`, `/ventures`).

Generous vertical breathing room separates the minimalist top bar, the two-tone serif hero ("Hey, I'm Cédric." in near-white `#fafafa` followed by "I make websites & apps." in muted pewter `#a1a1a1`), a structured hairline-ruled key-value bio table, and a subtle dark-surface newsletter card (`#101010` with a `16px` radius). The overall mood feels quiet, confident, and craft-focused—like a printed index or developer-designer colophon translated into dark mode.

**Brand Assets Observed:**
- **Favicon / Avatar:** Circular portrait icon (`favicon-round.png`) used in the top-left header and inbox preview.
- **OG Image:** `og-image-4.jpg`.

---

## 2. Color Palette & Roles

### Primary Foundation
- **Obsidian Void (`#0a0a0a`)** — Root page background (`--framer-page-background`, `body.background-color`).
- **Charcoal Slate (`#101010`)** — Primary card and elevated container background (`--T18`, `card.background-color`).
- **Graphite Surface (`#171717`)** — Secondary container surface (`--T1`, `--T3`).
- **Deep Carbon (`#1c1c1c`)** — Subtle elevated surface / inner UI chrome (`--T19`).
- **Iron Gray (`#262626`)** — Pill button fills, keycap borders, and hairline structural dividers (`--T4`, `--T5`, `--T7`, `button.background-color`).

### Accent & Interactive
- **Electric Azure (`#1d84f5`)** — Observed custom token (`--T1a`), used for the unread status indicator dot in the newsletter inbox preview and the Billow badge accent.
- **Warm Amber (`#fde68a`)** on **Deep Ochre (`#3a2e04`)** — Observed custom tokens (`--T1d`, `--T1b`) for warm highlight/badge accents.
- **Hairline Pewter (`#666666`)** — Muted border/outline token (`--T16`).

### Typography & Text Hierarchy
- **Pure White (`#ffffff`)** — Root body text and high-emphasis UI labels (`--T8`, `--T9`, `body.color`).
- **Alabaster (`#fafafa`)** — Primary display headline, primary links, and active copy (`--T0`, `h1.color`, `link.color`).
- **Soft Silver (`#e5e5e5` / `#d4d4d4` / `#b9b9b9`)** — Mid-high neutral text steps (`--T2`, `--Tu`, `--Td`).
- **Muted Pewter (`#a1a1a1`)** — Secondary headline line, monospace slash-labels, and button text (`--T6`, `h2.color`, `button.color`).
- **Ash Gray (`#737373`)** — Tertiary muted text and subtle metadata (`--Tw`).

### Functional States
- **Coral Red (`#ff6467`)** — Observed custom token (`--Tx`), likely reserved for destructive or error states.
- **Success / Warning / Info States:** *Unknown* — not observable from the single static rendered state.

---

## 3. Typography Rules

The site uses the **Suisse** superfamily across three distinct voices—serif, sans-serif, and monospace—creating clear functional separation without visual clutter.

### Hierarchy & Weights
- **Display Hero (`h1`):** `"Suisse Works", ui-serif, Georgia, serif` — `48px`, weight `400` (regular), line-height `52.8px` (`1.1`), tight letter-spacing `-1.68px` (`-0.035em`, `--T10`). Uses color contrast (`#fafafa` vs `#a1a1a1`) across lines instead of bold weights.
- **Section / Index Labels (`h2`):** `"Suisse Intl Mono", "Suisse Intl Mono Box", ui-monospace, SFMono-Regular, Menlo, monospace` — `12px`, weight `400`, line-height `16px`, normal tracking. Styled with lowercase slash prefixes (`/does`, `/origin`, `/runs`, `/now`, `/newsletter`, `/ventures`) in `#a1a1a1`.
- **Headline / Sub-display (`--Tj`, `--To`):** `"Suisse Intl", ui-sans-serif, system-ui, sans-serif` — `20px` (`--To`), weight `400`, tight tracking `-0.025em` (`--Tt`), used for feature card copy and section statements.
- **Body Copy:** `"Suisse Intl", ui-sans-serif, system-ui, sans-serif` — `16px` (`--Tm`), `15px` (`--T11`), and `14px` (`--Tl`) steps, weight `400`, regular tracking. *(Note: `document.body` computed `font-family` falls back to `"Times New Roman"` at `16px` when unstyled, while text elements explicitly apply `--Tj` `Suisse Intl`.)*
- **Micro / Keycap Labels:** `11.5px` (`--T13`), `11px` (`--T12`), `10px` (`--Tf`) for keyboard shortcut badges (`Ctrl` `K`) and timestamps.

### Spacing Principles
- Display typography uses negative tracking (`-0.035em` at `48px`, `-0.025em` at `20px–30px`) for tight editorial poise.
- Body and monospace labels keep neutral tracking (`normal` / `0`) for legibility against the `#0a0a0a` background.

---

## 4. Component Stylings

### Buttons & Pill Badges
- **Primary / Pill Action:** Solid `#262626` background with `#a1a1a1` text and full pill rounding (`999px` border-radius). Used for compact inline venture pills (`/runs`: `Trueform`, `Billow`, `Canvas Supply`, `Dark`) and the circular arrow submit button (`->`) in the newsletter form.
- **Hover / Focus / Active States:** *Unknown* — not observable from the static render.

### Cards & Containers
- **Feature Card (Newsletter):** `16px` border-radius, `#101010` surface background (`card.background-color`), housing a split 2-column layout: an embedded dark inbox UI preview on the left and editorial copy + email form on the right.
- **Elevation Strategy:** Flat tonal layering (`#0a0a0a` -> `#101010` -> `#171717` -> `#1c1c1c`) with subtle `1px` hairline borders (`#262626`) rather than drop shadows. Also includes translucent `color-mix(in oklab, oklch(0.145 0 0) 70%–80%, transparent)` tokens (`--T14`, `--T15`, `--Te`) for glass/overlay surfaces.

### Navigation
- **Top Bar:** Minimalist horizontal header with circular avatar + name (`Cédric`) on the left, and a command-palette trigger (`Ask me anything` + `Ctrl` `K` keycaps) on the right.
- **Mobile Navigation:** *Unknown* — only desktop `1920x1080` viewport was rendered.

### Inputs & Forms
- **Newsletter Email Input:** Minimalist underline-style / dashed-bottom-border input (`Enter email` placeholder) paired with a circular `#262626` icon submit button (`->`).
- **Focus / Validation States:** *Unknown* — not observable from the static render.

### Domain-Specific Components
- **Slash-Index Bio Table:** A 4-row hairline-divided list (`1px` horizontal rules) pairing `12px` monospace slash-keys (`/does`, `/origin`, `/runs`, `/now`) in `#a1a1a1` on the left with concise sans-serif statements or inline pill badges on the right.
- **Embedded Inbox Mockup:** A miniature dark-mode email client preview inside the newsletter card featuring an unread `#1d84f5` dot, sender avatar, subject line, and skeleton placeholder rows below.

---

## 5. Layout Principles

### Grid & Structure
- **Container Max Width:** `672px` (`--Ti`), centered horizontally on the `1920px` desktop viewport with ample dark negative space on both flanks.
- **Section Flow:** Single-column vertical stack with a 2-column split inside the `/newsletter` feature card and a 2-column key/value grid for the slash-index bio rows.
- **Responsive Breakpoints:** *Unknown* — not observable from a single `1920x1080` render.

### Whitespace Strategy
- **Base Unit:** `4px` (`--Th`), scaling cleanly through `8px` (`--Tg`), `10px` (`--Tf`), `12px` (`--Tk`), `14px` (`--Tl`), `16px` (`--Tm`), `18px` (`--Tn`), `20px` (`--To`), `24px` (`--Tp`), `30px` (`--Tq`), `36px` (`--Tr`), `42px` (`--T1c`), `48px` (`--Ts`).
- **Section Rhythm:** Computed spacing samples show `16px`, `24px`, `32px`, `64px`, and `80px` vertical gaps separating major blocks (header -> hero -> bio index -> newsletter card -> `/ventures`).

### Alignment & Visual Balance
- Strictly left-aligned typography within the centered `672px` column, giving the page the structured rhythm of a technical spec or editorial essay.
- Visual weight is balanced by alternating sparse text blocks with the denser `/newsletter` split card.

### Responsive Behavior & Touch
- *Unknown* — mobile viewport and touch-target behavior were not rendered.

---

## 6. Design System Notes for Stitch Generation

### Language to Use
Describe the interface as **"nocturnal editorial minimalism"**, **"high-contrast monochrome on obsidian (`#0a0a0a`)"**, **"restrained Swiss typography"**, and **"flat tonal layering with hairline dividers"**. Avoid mentioning gradients, heavy drop shadows, or vibrant backgrounds.

### Color References
- Canvas: **Obsidian Void (`#0a0a0a`)**
- Card Surface: **Charcoal Slate (`#101010`)** and **Graphite Surface (`#171717`)**
- Interactive Pills & Hairlines: **Iron Gray (`#262626`)**
- Primary Ink: **Alabaster (`#fafafa`)** and **Pure White (`#ffffff`)**
- Secondary Ink & Mono Labels: **Muted Pewter (`#a1a1a1`)**
- Micro Accent: **Electric Azure (`#1d84f5`)**

### Component Prompts
- **Hero & Bio Index:** *"Create a centered `672px` dark-mode (`#0a0a0a`) portfolio hero with a `48px` regular-weight `Suisse Works` serif headline—first line in `#fafafa`, second line in `#a1a1a1`—followed by a 4-row hairline-divided table using `12px` `Suisse Intl Mono` slash-prefixed keys (`/does`, `/origin`, `/runs`, `/now`) on the left and concise `Suisse Intl` statements or `#262626` pill badges on the right."*
- **Newsletter Feature Card:** *"Design a `16px`-rounded `#101010` split card on `#0a0a0a`. Left side: a miniature dark inbox preview with an `#1d84f5` unread dot and muted skeleton rows. Right side: a `12px` mono `/newsletter` label, `20px` `Suisse Intl` copy in `#fafafa` and `#a1a1a1`, and a minimal underline email input paired with a `#262626` circular arrow submit button."*

### Incremental Iteration
- Keep font weights at `400` (regular) and establish hierarchy through size, serif-vs-sans-vs-mono contrast, and `#fafafa` vs `#a1a1a1` opacity steps rather than bolding everything.
- Preserve the `672px` single-column discipline and `4px`/`8px` spacing rhythm; verify hover, focus, and mobile breakpoint behaviors against the source codebase if available.
