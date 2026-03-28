/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./**/*.{js,ts}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Playwrite IE'", 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ["'Iosevka Charon Mono'", 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
