import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "Inter", "system-ui", "sans-serif"]
      },
      fontSize: {
        tvLabel: ["clamp(1rem, 1.2vw, 1.45rem)", { lineHeight: "1.15" }],
        tvBody: ["clamp(1.1rem, 1.55vw, 1.85rem)", { lineHeight: "1.35" }],
        tvTitle: ["clamp(2rem, 4.2vw, 5.5rem)", { lineHeight: "0.95" }],
        tvHero: ["clamp(4rem, 9.4vw, 12.5rem)", { lineHeight: "0.86" }],
        tvTimer: ["clamp(6rem, 15vw, 18rem)", { lineHeight: "0.78" }]
      },
      colors: {
        coal: "#080a0c",
        asphalt: "#101419",
        graphite: "#1a2027",
        volt: "#c8ff3d",
        pulse: "#ff5a3d",
        aqua: "#57d9ff"
      },
      boxShadow: {
        glow: "0 0 42px rgba(200, 255, 61, 0.18)",
        panel: "0 24px 80px rgba(0, 0, 0, 0.35)"
      },
      screens: {
        tv: "1800px"
      }
    }
  },
  plugins: []
};

export default config;
