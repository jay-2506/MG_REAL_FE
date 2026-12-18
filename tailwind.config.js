/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      white: '#FFFFFF',
      navy: {
        950: '#0A1220',
        900: '#101C30',
        800: '#1A2B47',
        700: '#243A5E',
        600: '#314C78',
        100: '#E5E8EE',
        50: '#F2F4F7',
      },
      gold: {
        700: '#6E582B', // AA-compliant on ivory-50 & white (5.9:1)
        600: '#8A7039',
        500: '#B89B5E',
        400: '#D8BD83', // Primary accent (<=5% screen budget; use on navy-900 for text/icons)
        300: '#E4D0A4',
        200: '#EFE2C5',
        100: '#F7F1E2',
      },
      ivory: {
        50: '#F8F7F4',
        100: '#EFECE4',
        200: '#E2DDD0',
        300: '#D1C9B8',
      },
      charcoal: {
        900: '#181C22',
        800: '#252A32',
        700: '#383F4B',
        600: '#4E5561',
        500: '#5E6572',
        400: '#7A818D',
        300: '#A5AAB3',
      },
      crimson: {
        50: '#FEF2F2',
        200: '#FECACA',
        400: '#F87171',
        600: '#DC2626',
        700: '#B91C1C',
        800: '#991B1B',
      },
    },
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        brand: ['"Cinzel"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        eyebrow: ['0.78rem', { lineHeight: '1.4', letterSpacing: '0.22em' }],
        'body-sm': ['0.9375rem', { lineHeight: '1.65' }],
        body: ['1.0625rem', { lineHeight: '1.7' }],
        h5: ['1.35rem', { lineHeight: '1.35', letterSpacing: '0.005em' }],
        h4: ['1.65rem', { lineHeight: '1.28' }],
        h3: ['2.1rem', { lineHeight: '1.22', letterSpacing: '-0.01em' }],
        h2: ['2.6rem', { lineHeight: '1.14', letterSpacing: '-0.015em' }],
        h1: ['3.25rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        hero: ['clamp(2.75rem, 5.2vw, 5rem)', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
      },
      maxWidth: {
        container: '1280px',
        prose: '70ch',
      },
      borderRadius: {
        none: '0px',
        xs: '2px',
        sm: '3px',
        DEFAULT: '4px',
        md: '4px',
        lg: '6px',
        full: '9999px',
      },
      spacing: {
        18: '4.5rem', // 72px
        24: '6rem', // 96px
        32: '8rem', // 128px
        36: '9rem', // 144px
        40: '10rem', // 160px
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      transitionDuration: {
        400: '400ms',
        500: '500ms',
        600: '600ms',
      },
      boxShadow: {
        subtle: '0 1px 2px rgba(16, 28, 48, 0.04)',
        card: '0 8px 24px -12px rgba(16, 28, 48, 0.12)',
        elevated: '0 16px 40px -16px rgba(16, 28, 48, 0.18)',
      },
    },
  },
  plugins: [],
};
