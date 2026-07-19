import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          950: '#0a0e27',
          900: '#0f1729',
          800: '#1e293b',
          700: '#334155',
        },
        cyan: {
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
        },
      },
      animation: {
        'blob': 'blob 7s infinite',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 3s ease-in-out infinite',
        'pulse-slow': 'pulse-slow 2s ease-in-out infinite',
        'scan': 'scan 2s ease-in-out infinite',
      },
      keyframes: {
        blob: {
          '0%, 100%': 'transform: translate(0, 0) scale(1)',
          '33%': 'transform: translate(30px, -50px) scale(1.1)',
          '66%': 'transform: translate(-20px, 20px) scale(0.9)',
        },
        float: {
          '0%, 100%': 'transform: translateY(0px)',
          '50%': 'transform: translateY(-20px)',
        },
        glow: {
          '0%, 100%': 'box-shadow: 0 0 5px rgba(0, 212, 255, 0.5), 0 0 10px rgba(0, 212, 255, 0.3)',
          '50%': 'box-shadow: 0 0 20px rgba(0, 212, 255, 0.8), 0 0 30px rgba(0, 212, 255, 0.5)',
        },
        'pulse-slow': {
          '0%, 100%': 'opacity: 1',
          '50%': 'opacity: 0.5',
        },
        scan: {
          '0%, 100%': 'transform: translateY(0)',
          '50%': 'transform: translateY(10px)',
        },
      },
      backdropBlur: {
        'xl': '20px',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(0, 212, 255, 0.3)',
        'glow-lg': '0 0 30px rgba(0, 212, 255, 0.5)',
      },
      fontFamily: {
        sans: ['Sora', 'system-ui', 'sans-serif'],
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
    },
  },
  plugins: [
    require('tailwindcss/plugin')(function ({ addBase, addComponents, addUtilities }: any) {
      addUtilities({
        '.animate-blob': {
          animation: 'blob 7s infinite',
        },
        '.animation-delay-2000': {
          animationDelay: '2s',
        },
        '.animation-delay-4000': {
          animationDelay: '4s',
        },
      });
    }),
  ],
};

export default config;
