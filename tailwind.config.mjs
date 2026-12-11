import typography from "@tailwindcss/typography";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        ink: "#1B1F23",
        paper: "#F7F4EE",
        accent: "#B14623",
        muted: "#5B5F65"
      },
      fontFamily: {
        // Titles use Special Elite (see global.css); the header uses Karla, the
        // footer IBM Plex Sans, and everything else Literata.
        serif: ["Literata", "Georgia", "serif"],
        sans: ["Literata", "Georgia", "serif"],
        nav: ["Karla", "Arial", "sans-serif"],
        footer: ["'IBM Plex Sans'", "Arial", "sans-serif"]
      }
    }
  },
  plugins: [typography]
};
