import type { Config } from 'tailwindcss'

export default {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './composables/**/*.{js,ts}',
    './app.vue',
    './error.vue',
  ],
  theme: {
    extend: {
      colors: {
        'wab-navy': '#1B2A4A',
        'wab-navy-dark': '#0D1821',
        'wab-gold': '#B8902E',
        'wab-gold-light': '#C9A84C',
        'wab-gold-pale': '#E8C87B',
        'wab-offwhite': '#F8F5EF',
        'wab-sand': '#E8DDD0',
        'wab-charcoal': '#2C3341',
        'wab-stone': '#8A8178',
      },
      fontFamily: {
        serif: ['Cormorant Garant', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        'ultra': '0.25em',
      },
      lineHeight: {
        'tight-plus': '1.15',
      },
    },
  },
  plugins: [],
} satisfies Config
