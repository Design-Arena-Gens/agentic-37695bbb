import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        canonRed: "#BC0024"
      },
      fontFamily: {
        canon: ["var(--font-canon)", "serif"]
      }
    }
  },
  plugins: []
};

export default config;
