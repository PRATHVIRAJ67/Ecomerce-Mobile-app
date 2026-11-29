// Design tokens come only from Shared/constants/tokens.ts (shared with the website): colours, type scale, spacing
// and radii. Tailwind loads this config through jiti, which compiles the TypeScript import.
const { palette, radius, spacing, typeScale } = require('../../Shared/constants/tokens.ts');

const px = (n) => `${+n.toFixed(2)}px`;

// Tailwind's spacing keys, in px on the 4 px grid (p-4 = 16 px). Explicit px so a phone and the web build render the
// same sizes (NativeWind would otherwise turn rem into 14 px on a phone).
const SPACING_STEPS = [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 20, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 72, 80, 96];

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    spacing: { px: '1px', 0: '0px', ...Object.fromEntries(SPACING_STEPS.map((step) => [step, px(step * spacing.unit)])) },
    extend: {
      colors: palette,
      // text-display, text-h1 … text-caption (phone sizes; letter-spacing converted from em to px for React Native).
      fontSize: Object.fromEntries(
        Object.entries(typeScale).map(([name, t]) => [name, [px(t.size), { lineHeight: px(t.line), ...('tracking' in t ? { letterSpacing: px(t.tracking * t.size) } : {}) }]]),
      ),
      borderRadius: { DEFAULT: px(radius.sm), ...Object.fromEntries(Object.entries(radius).map(([name, value]) => [name, px(value)])) },
      fontFamily: {
        // Custom fonts are selected by family (not fontWeight) so Android renders the right face.
        display: ['Fraunces_600SemiBold'],
        'display-medium': ['Fraunces_500Medium'],
        'display-italic': ['Fraunces_500Medium_Italic'],
        sans: ['Inter_400Regular'],
        'ui-medium': ['Inter_500Medium'],
        'ui-semibold': ['Inter_600SemiBold'],
        'ui-bold': ['Inter_700Bold'],
      },
    },
  },
  plugins: [],
};
