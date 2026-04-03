/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        /* Фон — нейтральный тёмный; brand/accent — только UX-акценты (как на mfl) */
        canvas: {
          DEFAULT: '#09090b',
          lift: '#0c0c0f',
          panel: '#101014',
          card: '#141419',
        },
        accent: {
          DEFAULT: '#FF6A13',
          dim: '#ff8f4d',
          glow: 'rgba(255, 106, 19, 0.14)',
        },
        brand: {
          orange: '#FF6A13',
          violet: '#1C249F',
          navy: '#000057',
          plum: '#3E3E70',
          silver: '#D9D9D9',
          border: '#3F3F3F',
          grape: '#4D2065',
          rust: '#A74523',
        },
      },
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        hero: ['clamp(2.65rem, 4.5vw + 1.1rem, 8rem)', { lineHeight: '0.92', letterSpacing: '-0.042em' }],
        section: ['clamp(1.625rem,3.2vw,2.5rem)', { lineHeight: '1.12', letterSpacing: '-0.02em' }],
      },
      maxWidth: {
        measure: '40rem',
        'measure-lg': '46rem',
        content: '76rem',
      },
      boxShadow: {
        lift: '0 24px 80px rgba(0,0,0,0.5)',
        frame: '0 0 0 1px rgba(255,255,255,0.06), 0 32px 64px -12px rgba(0,0,0,0.55)',
        glow: '0 0 72px -10px rgba(255, 106, 19, 0.28), 0 0 120px -40px rgba(28, 36, 159, 0.14)',
        'glow-sm': '0 0 48px -14px rgba(255, 106, 19, 0.22)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(3deg, #4D2065 0%, #A74523 100%)',
        /* Лёгкие всполохи поверх тёмного — не перекрашивают весь экран */
        'hero-glow':
          'radial-gradient(ellipse 85% 50% at 50% -12%, rgba(255,106,19,0.065), transparent 55%), radial-gradient(ellipse 45% 38% at 100% 0%, rgba(28,36,159,0.055), transparent 50%), radial-gradient(ellipse 40% 32% at 0% 85%, rgba(77,32,101,0.04), transparent 50%)',
        mesh: 'radial-gradient(at 78% 18%, rgba(255,106,19,0.045) 0px, transparent 45%), radial-gradient(at 22% 82%, rgba(28,36,159,0.05) 0px, transparent 42%), radial-gradient(at 50% 50%, rgba(255,255,255,0.02) 0px, transparent 55%)',
        'line-fade': 'linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent)',
        'accent-line': 'linear-gradient(180deg, rgba(255,106,19,0.95), rgba(255,106,19,0.15))',
        /* Базовый тёмный градиент страницы (нейтральный, лёгкий «объём») */
        'page-base':
          'radial-gradient(ellipse 120% 75% at 50% -28%, #16141c 0%, #0d0d10 40%, #080809 100%), linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.35) 100%)',
      },
      transitionDuration: {
        interactive: '150ms',
        'ui-fast': '50ms',
      },
      keyframes: {
        'mesh-breathe': {
          '0%, 100%': { opacity: '0.88' },
          '50%': { opacity: '1' },
        },
        'hero-orb': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(8%, -4%) scale(1.05)' },
          '66%': { transform: 'translate(-6%, 6%) scale(0.98)' },
        },
        'scroll-hint': {
          '0%, 100%': { transform: 'translateY(0)', opacity: '0.5' },
          '50%': { transform: 'translateY(6px)', opacity: '1' },
        },
      },
      animation: {
        'mesh-breathe': 'mesh-breathe 14s ease-in-out infinite',
        'hero-orb': 'hero-orb 18s ease-in-out infinite',
        'scroll-hint': 'scroll-hint 2.2s ease-in-out infinite',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
