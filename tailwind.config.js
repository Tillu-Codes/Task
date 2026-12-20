/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  corePlugins: {
    // The app ships its own base styles; only the utilities the user page needs
    // should be generated, without Tailwind's global reset.
    preflight: false,
  },
  theme: {
    extend: {},
  },
  plugins: [],
};
