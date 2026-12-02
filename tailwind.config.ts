import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#07131f",
        navy: "#0b2734",
        ocean: "#123348",
        forest: "#0f3a32",
        mint: "#28b69a",
        emerald: "#087f70",
        seafoam: "#e7f6f2",
        gold: "#c9a45b",
        mist: "#f4f8f7",
      },
      fontFamily: {
        sans: [
          "Pretendard",
          "Noto Sans KR",
          "Apple SD Gothic Neo",
          "Malgun Gothic",
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "Segoe UI",
          "Arial",
          "sans-serif",
        ],
      },
      boxShadow: {
        premium: "0 24px 80px rgba(7, 35, 45, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
