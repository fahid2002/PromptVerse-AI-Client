/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,jsx}',
    './src/components/**/*.{js,jsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        display: ['Space Grotesk', 'Inter', 'ui-sans-serif'],
      },
      colors: {
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        line: 'var(--line)',
        lime: 'var(--lime)',
        purple: 'var(--purple)',
        pink: 'var(--pink)',
        cyan: 'var(--cyan)',
      },
      boxShadow: {
        hard: 'var(--shadow)',
        soft: 'var(--soft-shadow)',
      },
    },
  },
  plugins: [],
};
