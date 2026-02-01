import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors
        'deep-ocean': '#0A2463',
        'coral-accent': '#FF6B6B',
        'turquoise-data': '#2EC4B6',
        'sandy-beige': '#E8DCC4',
        // Secondary Colors
        'dark-navy': '#001233',
        'light-aqua': '#CBF3F0',
        'seafoam': '#84A59D',
        // Alert Colors
        'warning-coral': '#FF9F1C',
        'success-green': '#40916C',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['DM Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'gradient-ocean': 'linear-gradient(180deg, #001233 0%, #0A2463 50%, #2EC4B6 100%)',
        'gradient-hero': 'linear-gradient(180deg, rgba(0, 18, 51, 0.8) 0%, rgba(10, 36, 99, 0.6) 100%)',
      },
      animation: {
        'wave': 'wave 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        wave: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(2deg)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
