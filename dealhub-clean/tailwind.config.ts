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
        background: "#0a0a0f",
        surface: "#111118",
        "surface-light": "#1a1a24",
        border: "#2a2a38",
        text: "#e8e8f0",
        "text-muted": "#6b6b80",
        primary: "#6366f1",
        "primary-light": "#818cf8",
        accent: "#f59e0b",
        "accent-green": "#10b981",
        "accent-red": "#ef4444",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
