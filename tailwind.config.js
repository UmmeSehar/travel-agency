/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Exact palette derived directly from Exotic Travels official logo (@exotic_travelntours)
        navy: {
          950: '#050F24',
          900: '#0B1E44', // Logo outer ring & typography
          800: '#122B5E',
          700: '#1B3E7E',
        },
        lagoon: {
          700: '#166173',
          600: '#1D7A8E', // Logo turquoise sea & IG campaign teal
          500: '#3FA1A0',
          400: '#5BB7B2',
        },
        sunset: {
          500: '#E89228',
          400: '#F5A742', // Logo sun & beach amber accent
          300: '#FCC77D',
        },
        sand: {
          50: '#FDFBF7',
          100: '#FBF8F2', // Editorial alabaster canvas
          200: '#F3EDE2',
          300: '#E7DEC9',
        },
        slateink: {
          900: '#0E1B34',
          700: '#2B3E5C',
          500: '#566782',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '-apple-system', 'sans-serif'],
        mono: ['"Space Grotesk"', 'monospace'],
      },
      perspective: {
        '1000': '1000px',
        '1600': '1600px',
      },
      boxShadow: {
        'depth-soft': '0 22px 55px -20px rgba(11, 30, 68, 0.18)',
        'depth-deep': '0 32px 80px -24px rgba(5, 15, 36, 0.38)',
        'amber-glow': '0 16px 42px -12px rgba(245, 167, 66, 0.48)',
      },
      keyframes: {
        kenBurns: {
          '0%': { transform: 'scale(1.0) translate3d(0, 0, 0)' },
          '50%': { transform: 'scale(1.08) translate3d(-1.5%, -1%, 0)' },
          '100%': { transform: 'scale(1.0) translate3d(0, 0, 0)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmerLine: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'ken-burns': 'kenBurns 24s ease-in-out infinite',
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'marquee': 'marquee 32s linear infinite',
      },
    },
  },
  plugins: [],
};
