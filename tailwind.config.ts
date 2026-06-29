import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#070A0F",
        navy: "#0B111B",
        panel: "#111925",
        orange: "#F36B21",
        "orange-light": "#FF8A42",
      },
      boxShadow: { orange: "0 16px 50px rgba(243,107,33,.18)" },
    },
  },
  plugins: [],
} satisfies Config;
