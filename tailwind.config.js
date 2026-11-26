/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(${name}) / <alpha-value>)`;

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: token('--bg-canvas'),
        surface: token('--bg-surface'),
        elevated: token('--bg-elevated'),
        line: token('--border-subtle'),
        'line-strong': token('--border-hover'),
        ink: token('--text-primary'),
        'ink-2': token('--text-secondary'),
        'ink-3': token('--text-muted'),
        accent: token('--accent'),
        'accent-fg': token('--accent-fg'),
        ok: token('--ok'),
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'Consolas', 'monospace'],
      },
      borderRadius: {
        sm: '2px',
        md: '3px',
        lg: '4px',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
      },
      animation: {
        blink: 'blink 1.1s steps(1) infinite',
      },
    },
  },
  plugins: [],
}
