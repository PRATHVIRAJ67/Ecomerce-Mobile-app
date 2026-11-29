/**
 * URU design tokens — the single source of truth for colour, type, spacing, radius and shadow.
 *
 * Nothing in the apps defines these values again. They are consumed by:
 *  - Website/Frontend/vite.config.ts → generates src/styles/tokens.generated.css (Tailwind v4 `@theme` variables:
 *    `--color-*`, `--text-*`, `--spacing`, `--radius-*`, `--shadow-*`) on every dev start and build;
 *  - Mobile/Frontend/tailwind.config.js → NativeWind theme (colours, font sizes, spacing, radii);
 *  - Mobile/Frontend/src/lib/theme.ts → `C` and `shadow` (icon colours, gradients, native shadows).
 * Colour naming follows Tailwind: numeric keys are shades, `DEFAULT` is the bare name (`cream`), other keys are
 * suffixes (`cream-dark`). `node scripts/check-design-tokens.mjs` checks that redesigned screens use nothing else.
 */
export const palette = {
  forest: {
    50: '#F0F6F2',
    100: '#E7EFEA',
    200: '#C7DACF',
    300: '#9CBFAB',
    400: '#5F9A7B',
    500: '#2F7D5A',
    600: '#2C6B52',
    700: '#174D38',
    800: '#0F3526',
    900: '#0A2A1D',
  },
  terracotta: {
    50: '#FDF6F1',
    100: '#FBEDE4',
    200: '#F4CFB6',
    300: '#EAA77F',
    500: '#D97745',
    600: '#B85E2F',
    700: '#97491F',
  },
  /** Accents from the home hero artwork (Website/Frontend/src/assets/hero): gold highlights and the saffron button. */
  turmeric: { 200: '#FCD580', 300: '#FAC85C', 400: '#FEBA0A' },
  saffron: { 500: '#EA6D03', 600: '#CC5F02' },
  /** The deep green of the hero artwork, behind the picture where it doesn't reach. */
  leaf: '#073416',
  cream: { DEFAULT: '#FAF7F0', dark: '#F1EBDD' },
  sand: '#E9DFCA',
  ink: { DEFAULT: '#1D2722', soft: '#4A5650' },
  /** Secondary text. 4.94:1 on cream, 5.28:1 on white (WCAG AA ≥ 4.5:1) — see scripts/check-contrast.mjs. */
  muted: '#646E69',
  line: '#E6E0D2',
  success: { DEFAULT: '#2E7D4F', tint: '#E3F2E8' },
  warning: { DEFAULT: '#9A6416', tint: '#FCF3DC' },
  danger: { DEFAULT: '#B83A2E', tint: '#FBE7E4' },
} as const;

/** Flat aliases of the palette (kept for existing imports; staff consoles use `info`). */
export const colors = {
  forest: palette.forest[700],
  forestDark: palette.forest[800],
  forestDeep: palette.forest[900],
  forestSoft: palette.forest[600],
  forestTint: palette.forest[100],
  terracotta: palette.terracotta[500],
  terracottaDark: palette.terracotta[600],
  terracottaTint: palette.terracotta[100],
  cream: palette.cream.DEFAULT,
  creamDark: palette.cream.dark,
  white: '#FFFFFF',
  ink: palette.ink.DEFAULT,
  inkSoft: palette.ink.soft,
  muted: palette.muted,
  line: palette.line,
  success: palette.success.DEFAULT,
  successTint: palette.success.tint,
  warning: palette.warning.DEFAULT,
  warningTint: palette.warning.tint,
  danger: palette.danger.DEFAULT,
  dangerTint: palette.danger.tint,
  info: '#2F6690',
  infoTint: '#E4EEF6',
} as const;

export const fonts = {
  display: 'Fraunces',
  body: 'Inter',
} as const;

/**
 * Type scale, in px. Redesigned screens use only these sizes: `text-display`, `text-h1` … `text-caption` on both apps.
 * Each step carries its line height, plus letter-spacing (em) for the large serif sizes. `desktop` applies on the
 * website from 768 px wide; the app always uses the phone size. Pair display–h3 with `font-display` (Fraunces);
 * h4 and below are Inter unless a design calls for the serif.
 *
 *   display  hero headline            h3       card / panel heading     small    secondary text, buttons, labels
 *   h1       page title               h4       small heading            caption  meta (origin, unit, MRP), badges
 *   h2       section title            body     paragraphs, inputs
 */
export const typeScale = {
  display: { size: 40, line: 44, tracking: -0.02, desktop: { size: 60, line: 64 } },
  h1: { size: 30, line: 36, tracking: -0.02, desktop: { size: 40, line: 48 } },
  h2: { size: 24, line: 30, tracking: -0.01, desktop: { size: 32, line: 38 } },
  h3: { size: 20, line: 26, desktop: { size: 24, line: 30 } },
  h4: { size: 18, line: 24 },
  body: { size: 16, line: 24 },
  small: { size: 14, line: 20 },
  caption: { size: 12, line: 16 },
} as const;

/**
 * Spacing is a 4 px grid. Tailwind's numeric spacing classes ARE this scale on both apps: p-1 = 4 px, p-2 = 8,
 * p-3 = 12, p-4 = 16, p-5 = 20, p-6 = 24, p-8 = 32 … Use whole steps; 0.5 (2 px) is the only half step, for hairline
 * nudges. For React Native inline styles use `space(n)` (e.g. `gap: space(3)` = 12).
 */
export const spacing = { unit: 4 } as const;
export const space = (steps: number): number => steps * spacing.unit;

/**
 * Corner radii, in px. Names match Tailwind's `rounded-*` on both apps (`rounded` alone = sm).
 * Typical use: chips/tags sm, inputs and buttons xl, product cards 2xl, sheets and hero panels 3xl, pills full.
 */
export const radius = { sm: 4, lg: 8, xl: 12, '2xl': 16, '3xl': 24, full: 9999 } as const;

/**
 * Elevation: `shadow-sm | shadow-card | shadow-lift | shadow-raised` on the website, `shadow.*` style objects in the app
 * (src/lib/theme.ts). `layers` is the CSS box-shadow; `native` is the single shadow iOS/Android can draw for it.
 *   sm: small floating controls (heart, badges)   card: resting cards   lift: hovered cards, menus   raised: drawers, modals
 */
export const shadows = {
  sm: {
    layers: [
      { y: 1, blur: 2, color: palette.ink.DEFAULT, alpha: 0.06 },
      { y: 2, blur: 6, color: palette.ink.DEFAULT, alpha: 0.06 },
    ],
    native: { color: palette.forest[800], y: 2, radius: 4, opacity: 0.08, elevation: 1 },
  },
  card: {
    layers: [
      { y: 1, blur: 2, color: palette.ink.DEFAULT, alpha: 0.04 },
      { y: 6, blur: 20, color: palette.ink.DEFAULT, alpha: 0.05 },
    ],
    native: { color: palette.forest[800], y: 6, radius: 14, opacity: 0.07, elevation: 2 },
  },
  lift: {
    layers: [{ y: 14, blur: 40, color: palette.forest[800], alpha: 0.14 }],
    native: { color: palette.forest[800], y: 12, radius: 24, opacity: 0.16, elevation: 8 },
  },
  raised: {
    layers: [{ y: 20, blur: 60, color: palette.forest[800], alpha: 0.22 }],
    native: { color: palette.forest[800], y: 16, radius: 32, opacity: 0.22, elevation: 12 },
  },
} as const;

export const brand = {
  name: 'URU',
  tagline: 'Your Village. Your City. Your URU.',
} as const;
