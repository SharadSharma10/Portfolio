import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './data/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#0d1117',
        surface: '#11161d',
        'surface-2': '#161b22',
        'surface-3': '#1c2129',
        line: '#21262d',
        'line-soft': '#1b2029',
        ink: '#e6edf3',
        'ink-dim': '#9aa5b1',
        'ink-faint': '#57606a',
        gold: '#e3b341',
        violet: '#bc8cff',
        mint: '#3fb950',
        sky: '#58a6ff',
        rose: '#f0836c',
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Segoe UI"', 'sans-serif'],
        body: ['"Inter"', '"Segoe UI"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        'fluid-hero': 'clamp(2.5rem, 6vw, 5.5rem)',
        'fluid-h2': 'clamp(1.75rem, 4vw, 3rem)',
        'fluid-h3': 'clamp(1.25rem, 2.5vw, 1.75rem)',
      },
      maxWidth: {
        editor: '72rem',
      },
      boxShadow: {
        panel: '0 0 0 1px rgba(255,255,255,0.05), 0 24px 60px -20px rgba(0,0,0,0.6)',
        glow: '0 0 40px -8px rgba(227,179,65,0.35)',
      },
      backgroundImage: {
        grid: 'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        blink: 'blink 1.1s step-end infinite',
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16,1,0.3,1) forwards',
        marquee: 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
