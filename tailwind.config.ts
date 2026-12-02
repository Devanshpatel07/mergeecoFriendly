import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Medium Purple & Deep Purple scale (replaces former green primary)
        forest: {
          DEFAULT: '#7E47C2',
          light: '#9370DB',
          dark: '#5A279B',
          deep: '#361361',
        },
        // Lavender / Medium Purple secondary accent
        leaf: {
          DEFAULT: '#9370DB',
          light: '#B59CE8',
          dark: '#6633AA',
        },
        // Natural Green scale (replaces former terracotta orange)
        earth: {
          DEFAULT: '#2E7D32',
          light: '#4CAF50',
          dark: '#1B5E20',
        },
        // Golden scale for brand text beside logo
        gold: {
          DEFAULT: '#B8860B',
          light: '#D4AF37',
          dark: '#8A6200',
        },
        // Warm neutral surfaces
        cream: {
          DEFAULT: '#FAF6EE',
          light: '#FFFDF9',
          dark: '#F0E8D7',
          warm: '#F7EFE0',
        },
        // Black typography scale for descriptions & body copy
        ink: {
          DEFAULT: '#000000',
          light: '#000000',
          muted: '#000000',
          soft: '#1A1A1A',
        },
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'kraft': '0 4px 20px -2px rgba(126, 71, 194, 0.09), 0 2px 6px -1px rgba(46, 125, 50, 0.06)',
        'kraft-lg': '0 10px 30px -4px rgba(126, 71, 194, 0.14), 0 4px 12px -2px rgba(46, 125, 50, 0.09)',
        'lift': '0 14px 28px rgba(0,0,0,0.08), 0 10px 10px rgba(0,0,0,0.04)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      backgroundImage: {
        'kraft-pattern': "radial-gradient(#2E7D3215 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
