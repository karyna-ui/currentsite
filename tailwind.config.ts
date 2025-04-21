import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{ts,tsx}", // your components
    "./src/**/*.scss", // your SCSS files
  ],
  theme: {
    extend: {
      colors: {
        cyan: "var(--color-cyan)",
        lightpurple: "var(--color-lightpurple)",
        orange: "var(--color-orange)",
        black: "var(--color-black)",
        white: "var(--color-white)",
      },
    },
  },
  plugins: [],
};

export default config;
