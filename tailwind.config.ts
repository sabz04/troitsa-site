import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#FAF8F1",
        pure: "#FFFFFF",
        limestone: "#EEEAE0",
        birch: "#A6AF94",
        "birch-soft": "#E9EDE2",
        gold: "#968667",
        "gold-light": "#C6BA9F",
        graphite: "#343630",
        muted: "#65665D",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Cormorant Garamond", "Georgia", "serif"],
        accent: ["var(--font-accent-sans)", "Jost", "sans-serif"],
        sans: ["var(--font-golos)", "Golos Text", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
