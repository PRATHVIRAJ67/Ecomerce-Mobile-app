import { colors, palette, shadows } from '@ecommerce/shared';

/**
 * Colour + shadow tokens for places where className can't reach (icons, gradients, animated styles).
 * Values come from Shared/constants/tokens.ts — the same source as the Tailwind classes.
 */
export const C = {
  forest: palette.forest[700],
  forestDeep: palette.forest[800],
  forest900: palette.forest[900],
  forest600: palette.forest[600],
  forest100: palette.forest[100],
  forest50: palette.forest[50],
  terracotta: palette.terracotta[500],
  terracotta600: palette.terracotta[600],
  terracotta200: palette.terracotta[200],
  terracotta50: palette.terracotta[50],
  cream: palette.cream.DEFAULT,
  creamDark: palette.cream.dark,
  sand: palette.sand,
  white: colors.white,
  ink: palette.ink.DEFAULT,
  inkSoft: palette.ink.soft,
  muted: palette.muted,
  line: palette.line,
  success: palette.success.DEFAULT,
  warning: palette.warning.DEFAULT,
  danger: palette.danger.DEFAULT,
} as const;

type ShadowName = keyof typeof shadows;
const native = (name: ShadowName) => {
  const s = shadows[name].native;
  return { shadowColor: s.color, shadowOpacity: s.opacity, shadowRadius: s.radius, shadowOffset: { width: 0, height: s.y }, elevation: s.elevation };
};

/** The shared shadow set (Shared/constants/tokens.ts) as React Native style objects — same names as the website. */
export const shadow = {
  sm: native('sm'),
  card: native('card'),
  lift: native('lift'),
  raised: native('raised'),
} as const;
