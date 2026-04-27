import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#2d5f7c',
          accent:  '#3b9fd4',
          light:   '#5bc4e8',
          50:      '#e8f4fb',
          100:     '#c8e5f5',
        },
        surface: {
          0:   '#ffffff',
          50:  '#f0f2f4',
          200: '#d8dde3',
        },
        ink: {
          900: '#1a2e3b',
          700: '#3d5464',
          400: '#8da3b0',
        },
      },
      fontFamily: {
        sans:    ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-manrope)', 'var(--font-inter)', 'sans-serif'],
      },
      borderRadius: {
        card: '1rem',
        btn:  '0.5rem',
      },
      boxShadow: {
        card:       '0 1px 3px 0 rgb(0 0 0 / .06), 0 4px 16px -4px rgb(45 95 124 / .08)',
        'card-hover': '0 4px 24px -4px rgb(59 159 212 / .22)',
      },
    },
  },
  plugins: [],
}

export default config
