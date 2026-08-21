/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#06090F',
          900: '#0B0F19',
          850: '#0F1626',
          800: '#131D31',
          750: '#1A2640',
          700: '#1E293B',
          600: '#334155',
          500: '#475569',
          400: '#64748B',
          300: '#94A3B8',
          200: '#CBD5E1',
          100: '#E2E8F0',
          50: '#F8FAFC'
        },
        risk: {
          low: '#10B981',        // Green
          'low-bg': 'rgba(16, 185, 129, 0.12)',
          'low-border': 'rgba(16, 185, 129, 0.3)',
          medium: '#F59E0B',     // Amber
          'medium-bg': 'rgba(245, 158, 11, 0.12)',
          'medium-border': 'rgba(245, 158, 11, 0.3)',
          high: '#EF4444',       // Red
          'high-bg': 'rgba(239, 68, 68, 0.12)',
          'high-border': 'rgba(239, 68, 68, 0.3)',
          critical: '#DC2626',   // Critical Red
          'critical-bg': 'rgba(220, 38, 38, 0.16)',
          'critical-border': 'rgba(220, 38, 38, 0.4)'
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace']
      }
    },
  },
  plugins: [],
}
