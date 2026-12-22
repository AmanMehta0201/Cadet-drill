import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/app/**/*.{ts,tsx}", "./src/components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cadet: {
          canvas: "#eaf0ff",
          ink: "#0f172a",
          muted: "#475569",
          blue: "#0066cc",
          "blue-dark": "#0052a3",
          line: "#d7dfed",
          green: "#15803d",
          amber: "#92400e",
          red: "#b91c1c",
        },
      },
      boxShadow: {
        card: "0 10px 28px rgba(15, 23, 42, .08)",
        soft: "0 3px 12px rgba(15, 23, 42, .05)",
      },
      fontFamily: {
        display: ["'Avenir Next'", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
