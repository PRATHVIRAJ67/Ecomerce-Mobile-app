// Brand colours come only from Shared/constants/tokens.ts (shared with the website).
// Tailwind loads this config through jiti, which compiles the TypeScript import.
const { palette } = require('../../Shared/constants/tokens.ts');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: palette,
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
