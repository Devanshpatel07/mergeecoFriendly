import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Tokens map directly to CSS custom properties defined in src/styles/variables.css
        forest: {
          DEFAULT: 'var(--color-forest)',
          light: 'var(--color-forest-light)',
          dark: 'var(--color-forest-dark)',
          deep: 'var(--color-forest-deep)',
        },
        leaf: {
          DEFAULT: 'var(--color-leaf)',
          light: 'var(--color-leaf-light)',
          dark: 'var(--color-leaf-dark)',
        },
        earth: {
          DEFAULT: 'var(--color-earth)',
          light: 'var(--color-earth-light)',
          dark: 'var(--color-earth-dark)',
        },
        gold: {
          DEFAULT: 'var(--color-gold)',
          light: 'var(--color-gold-light)',
          dark: 'var(--color-gold-dark)',
        },
        cream: {
          DEFAULT: 'var(--color-cream)',
          light: 'var(--color-cream-light)',
          dark: 'var(--color-cream-dark)',
          warm: 'var(--color-cream-warm)',
        },
        ink: {
          DEFAULT: 'var(--color-ink)',
          light: 'var(--color-ink)',
          muted: 'var(--color-ink)',
          soft: 'var(--color-ink-soft)',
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
