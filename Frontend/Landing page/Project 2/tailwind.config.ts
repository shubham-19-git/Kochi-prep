import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F7F7F7",
        ink: "#111111",
        muted: "#70706D",
        lime: "#D8FF69",
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"],
      },
      animation: {
        ticker: "ticker 28s linear infinite",
      },
      keyframes: {
        ticker: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
