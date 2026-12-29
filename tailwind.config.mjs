/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Deep Teal — calming, healthcare-associated, trustworthy
        primary: {
          50:  '#F0FDFA',
          100: '#CCFBF1',
          200: '#99F6E4',
          300: '#5EEAD4',
          400: '#2DD4BF',
          500: '#14B8A6',
          600: '#0B7A70',  // 4.5:1 or better on white (WCAG AA text)
          700: '#0F766E',  // Buttons & text — 5.47:1 (AA all text) ← PRIMARY ACTION
          800: '#115E59',  // Hover states — 8.06:1 (AAA)
          900: '#134E4A',
        },
        // Blue from the Council's mark. It was orange, which read as red and green
        // next to the teal. Red is kept for crisis and emergency links.
        secondary: {
          50:  '#F0F5FC',
          100: '#DCE7F6',
          200: '#BBD0EC',
          300: '#92B2DE',
          400: '#6A94CF',
          500: '#4A7AC0',
          600: '#2F5C9E',  // 6.6:1 on white
          700: '#284F88',
          800: '#1F3E6B',
          900: '#182F51',
        },
        // Warm Gold — highlights, featured items
        accent: {
          50:  '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A',
          300: '#FCD34D',
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
          700: '#B45309',  // 4.87:1 vs white (AA)
          800: '#92400E',
          900: '#78350F',
        },
        // Success
        success: {
          50: '#F0FDF4',
          100: '#DCFCE7',
          200: '#BBF7D0',
          500: '#22C55E',
          600: '#15803D',  // 4.5:1 or better on white (WCAG AA text)
          700: '#15803D',
          800: '#166534',
        },
        // Warning
        warning: {
          50: '#FFFBEB',
          500: '#F59E0B',
          600: '#B45309',  // 4.5:1 or better on white (WCAG AA text)
          700: '#B45309',
        },
        // Error — RED STAYS RED for actual crisis/emergency elements only
        error: {
          50: '#FEF2F2',
          100: '#FEE2E2',
          200: '#FECACA',
          500: '#EF4444',
          600: '#DC2626',
          700: '#B91C1C',
          800: '#991B1B',
          900: '#7F1D1D',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Source Serif 4', 'Georgia', 'serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      minHeight: {
        'screen-safe': 'calc(100vh - 4rem)',
      }
    },
  },
  plugins: [],
}
