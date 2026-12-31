/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Newsreader"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        ivory: {
          DEFAULT: '#FAF9F6',
          soft: '#F3F1EB',
          border: '#E4E0D8',
        },
        charcoal: {
          DEFAULT: '#121214',
          surface: '#19191D',
          border: '#2A2A30',
        },
        graphite: {
          DEFAULT: '#1A1A1D',
          muted: '#5C5C64',
        },
        slateaccent: {
          DEFAULT: '#2F4858',
          light: '#7FA1B8',
        },
        burgundy: {
          DEFAULT: '#6E2E35',
          light: '#C47D84',
        },
        bronze: {
          DEFAULT: '#8C6A3E',
          light: '#C49B66',
        },
        sage: {
          DEFAULT: '#2D4A3E',
          light: '#7DA392',
        },
      },
    },
  },
  plugins: [],
};
