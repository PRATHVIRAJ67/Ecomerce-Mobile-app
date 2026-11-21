/**
 * URU design tokens — the single source of truth for brand colours.
 *
 * `palette` is the ONLY place colour values are defined. It is consumed directly by:
 *  - Website/Frontend/vite.config.ts → generates src/styles/tokens.generated.css (Tailwind v4 `@theme` variables,
 *    e.g. `--color-forest-700`, `--color-ink-soft`) on every dev start and build;
 *  - Mobile/Frontend/tailwind.config.js → NativeWind `theme.extend.colors`;
 *  - Mobile/Frontend/src/lib/theme.ts → `C` (icon colours, gradients, animated styles).
 * Naming follows Tailwind: numeric keys are shades, `DEFAULT` is the bare name (`cream`), other keys are suffixes (`cream-dark`).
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

export const radii = { sm: 8, md: 12, lg: 16, xl: 24, pill: 999 } as const;

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, '2xl': 32, '3xl': 48 } as const;

export const shadows = {
  card: '0 1px 2px rgba(29, 39, 34, 0.04), 0 4px 16px rgba(29, 39, 34, 0.06)',
  raised: '0 8px 30px rgba(15, 53, 38, 0.12)',
} as const;

export const brand = {
  name: 'URU',
  tagline: 'Your Village. Your City. Your URU.',
} as const;
