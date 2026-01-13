/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Bhagwa Orange - Primary Brand Color
        'primary-orange': '#FF6A00',
        'orange-dark': '#E85A00',
        'orange-light': '#FF8533',
        // Legacy support
        'electric-blue': '#00d4ff',
        // Text colors
        'text-primary': '#1C1C1E',
        'text-secondary': '#6B6B6F',
        'text-muted': '#8E8E93',
        // Glass
        'glass-fill': 'rgba(255, 255, 255, 0.55)',
        'glass-border': 'rgba(255, 255, 255, 0.65)',
        // States
        'success': '#34C759',
        'error': '#FF3B30',
      },
      fontFamily: {
        'system': ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'SF Pro Display', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 4px 16px rgba(0, 0, 0, 0.06)',
        'button': '0 2px 8px rgba(0, 0, 0, 0.08)',
        'orange': '0 4px 20px rgba(255, 106, 0, 0.25)',
        'orange-strong': '0 6px 30px rgba(255, 106, 0, 0.35)',
        'soft': '0 4px 12px rgba(0, 0, 0, 0.08)',
      },
      borderRadius: {
        'ios': '20px',
        'ios-lg': '24px',
        'ios-xl': '32px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'ripple': 'ripple 1.5s linear infinite',
        'pulse-ring': 'pulse-ring 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        ripple: {
          '0%': { transform: 'scale(0.8)', opacity: '1' },
          '100%': { transform: 'scale(2.4)', opacity: '0' },
        },
        'pulse-ring': {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.2', transform: 'scale(1.05)' },
        },
      }
    },
  },
  plugins: [],
}
