/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cloud: '#FAFAFA',
        'cloud-deep': '#F5F5F5',
        slate: {
          DEFAULT: '#1F2937',
          dark: '#111827',
          light: '#374151',
          fog: '#6B7280',
          mist: '#E5E7EB',
        },
        emerald: {
          DEFAULT: '#10B981',
          dark: '#059669',
          light: '#D1FAE5',
          pale: '#ECFDF5',
        },
        amber: {
          DEFAULT: '#F59E0B',
          dark: '#D97706',
          light: '#FEF3C7',
          pale: '#FFFBEB',
        },
      },
      fontFamily: {
        heading: ['"Inter"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      fontSize: {
        'hero': ['clamp(4rem, 10vw, 9rem)', { lineHeight: '0.9', letterSpacing: '-0.04em' }],
        'stat': ['clamp(3rem, 7vw, 6.5rem)', { lineHeight: '0.9', letterSpacing: '-0.03em' }],
        'display': ['clamp(2rem, 4vw, 3.5rem)', { lineHeight: '1.1', letterSpacing: '-0.025em' }],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
        '6xl': '3rem',
      },
      boxShadow: {
        'card': '0 4px 24px rgba(31,41,55,0.08)',
        'card-hover': '0 20px 48px rgba(31,41,55,0.14)',
        'form': '0 8px 40px rgba(31,41,55,0.12)',
        'emerald': '0 8px 32px rgba(16,185,129,0.3)',
        'amber': '0 8px 32px rgba(245,158,11,0.3)',
      },
      backgroundImage: {
        'grid-slate': 'linear-gradient(to right, rgba(31,41,55,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(31,41,55,0.06) 1px, transparent 1px)',
        'glow-emerald': 'radial-gradient(ellipse at center, rgba(16,185,129,0.12) 0%, transparent 70%)',
        'glow-amber': 'radial-gradient(ellipse at center, rgba(245,158,11,0.15) 0%, transparent 70%)',
      },
    },
  },
  plugins: [],
};