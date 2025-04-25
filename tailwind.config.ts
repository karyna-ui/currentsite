import type { Config } from "tailwindcss";

const config: Config = {
  theme: {
    extend: {
      screens: {},
    },
  },
  content: ["./src/**/*.{html,js,ts,jsx,tsx}"],
  plugins: [],
};

export default config;
