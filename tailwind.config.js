/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        parc: {
          blue: '#087CC1',
          navy: '#123C78',
          sky: '#DFF4FF',
          yellow: '#FFC928',
          pink: '#E91E8F',
          green: '#75C943',
          orange: '#FF9638',
          bg: '#F5FAFF',
        }
      },
      fontFamily: {
        display: ['"Nunito"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'soft': '0 10px 40px -10px rgba(18, 60, 120, 0.08)',
        'soft-lg': '0 20px 60px -15px rgba(8, 124, 193, 0.14)',
        '3d': '0 12px 0 -2px rgba(18, 60, 120, 0.08), 0 20px 35px -10px rgba(8, 124, 193, 0.18)',
        'glow-blue': '0 10px 30px -5px rgba(8, 124, 193, 0.35)',
        'glow-yellow': '0 10px 28px -5px rgba(255, 201, 40, 0.45)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(2deg)' },
        },
        floatReverse: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(10px) rotate(-2deg)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.95)', opacity: '0.8' },
          '70%': { transform: 'scale(1.25)', opacity: '0' },
          '100%': { transform: 'scale(1.25)', opacity: '0' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'float-reverse': 'floatReverse 7s ease-in-out infinite',
        'pulse-ring': 'pulseRing 2.2s cubic-bezier(0.24, 0, 0.38, 1) infinite',
      },
    },
  },
  plugins: [],
};
