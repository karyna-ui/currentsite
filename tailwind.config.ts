import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{scss,sass}", // ✅ Tailwind will parse these files
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
