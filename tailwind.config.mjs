/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Plum, from the purple figure in the Council's mark: buttons and links.
        primary: {
          50:  '#F7F3FA',
          100: '#EDE4F3',
          200: '#DAC8E5',
          300: '#C3A6D3',
          400: '#A67EBB',
          500: '#8A5FA6',
          600: '#6C3C86',  // 7.9:1 on white
          700: '#5B2A73',  // buttons and links, 10:1 on white
          800: '#451E59',
          900: '#2E1440',
        },
        // Marigold, from the orange figure: anything that can't wait.
        warning: {
          50:  '#FFF4DC',
          100: '#FFE9BD',
          200: '#F9D48A',
          500: '#F2962E',
          600: '#8A4B00',  // 6.4:1 on white
          700: '#8A4B00',
          800: '#6B3A00',
          900: '#4A2800',
        },
      },
      fontFamily: {
        sans: ['Atkinson Hyperlegible Next Variable', 'system-ui', 'sans-serif'],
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
