/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,html}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFCFB',
          100: '#FAF8F5',
          200: '#F4EFEA',
          300: '#EDE5DC',
          400: '#DECFC0',
          500: '#CBB49E',
        },
        navy: {
          950: '#0B132B',
          900: '#0F172A',
          850: '#152238',
          800: '#1E293B',
          700: '#334155',
          600: '#475569',
          500: '#64748B',
          400: '#94A3B8',
          300: '#CBD5E1',
          200: '#E2E8F0',
          100: '#F1F5F9',
          50: '#F8FAFC'
        },
        gold: {
          50: '#FAF8F0',
          100: '#F3EEDB',
          200: '#E7DCB7',
          300: '#D9C68E',
          400: '#C7AC62',
          500: '#B8973D',
          600: '#A4802E',
          700: '#836324',
          800: '#684D20',
          900: '#543E1D'
        },
        verdict: {
          legitimate: '#059669',
          'legitimate-bg': '#ECFDF5',
          'legitimate-border': '#A7F3D0',
          suspicious: '#D97706',
          'suspicious-bg': '#FFFBEB',
          'suspicious-border': '#FDE68A',
          fraud: '#DC2626',
          'fraud-bg': '#FEF2F2',
          'fraud-border': '#FECACA',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'Cinzel', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace']
      },
      borderRadius: {
        '12px': '12px',
        '14px': '14px',
        '16px': '16px',
        '20px': '20px',
        '24px': '24px',
      },
      boxShadow: {
        '2xs': '0 1px 2px 0 rgba(0, 0, 0, 0.03)',
        'luxury': '0 4px 20px -2px rgba(15, 23, 42, 0.04), 0 2px 6px -1px rgba(15, 23, 42, 0.02)',
        'luxury-hover': '0 12px 32px -4px rgba(15, 23, 42, 0.08), 0 4px 12px -2px rgba(15, 23, 42, 0.03)',
        'luxury-card': '0 1px 3px 0 rgba(0, 0, 0, 0.02), 0 10px 25px -5px rgba(15, 23, 42, 0.04)',
      }
    },
  },
  plugins: [],
}
