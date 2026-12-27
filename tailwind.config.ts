import type { Config } from 'tailwindcss'
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        walnut: 'var(--color-walnut)',
        ivory: 'var(--color-ivory)',
        beige: 'var(--color-beige)',
        charcoal: 'var(--color-charcoal)',
        bronze: 'var(--color-bronze)',
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config
