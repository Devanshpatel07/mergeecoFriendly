import type { Config } from 'tailwindcss';

const withOpacity = (rgbVar: string) => `rgb(var(${rgbVar}) / <alpha-value>)`;

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // RGB channels defined in src/styles/variables.css preserve Tailwind opacity modifiers
        forest: {
          DEFAULT: withOpacity('--rgb-forest'),
          light: withOpacity('--rgb-forest-light'),
          dark: withOpacity('--rgb-forest-dark'),
          deep: withOpacity('--rgb-forest-deep'),
        },
        leaf: {
          DEFAULT: withOpacity('--rgb-leaf'),
          light: withOpacity('--rgb-leaf-light'),
          dark: withOpacity('--rgb-leaf-dark'),
        },
        earth: {
          DEFAULT: withOpacity('--rgb-earth'),
          light: withOpacity('--rgb-earth-light'),
          dark: withOpacity('--rgb-earth-dark'),
        },
        gold: {
          DEFAULT: withOpacity('--rgb-gold'),
          light: withOpacity('--rgb-gold-light'),
          dark: withOpacity('--rgb-gold-dark'),
        },
        cream: {
          DEFAULT: withOpacity('--rgb-cream'),
          light: withOpacity('--rgb-cream-light'),
          dark: withOpacity('--rgb-cream-dark'),
          warm: withOpacity('--rgb-cream-warm'),
        },
        ink: {
          DEFAULT: withOpacity('--rgb-ink'),
          light: withOpacity('--rgb-ink'),
          muted: withOpacity('--rgb-ink'),
          soft: withOpacity('--rgb-ink-soft'),
        },
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        kraft: '0 4px 20px -2px rgba(126, 71, 194, 0.09), 0 2px 6px -1px rgba(46, 125, 50, 0.06)',
        'kraft-lg': '0 10px 30px -4px rgba(126, 71, 194, 0.14), 0 4px 12px -2px rgba(46, 125, 50, 0.09)',
        lift: '0 14px 28px rgba(0,0,0,0.08), 0 10px 10px rgba(0,0,0,0.04)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
};

export default config;
