import type { Config } from "tailwindcss";

// EasyHub brand colors on a light gray and white base: blue and gold accents, navy headings.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#0080C6", deep: "#006AA6", navy: "#002A5E", ink: "#001B40", gold: "#FFC20E", line: "#5DB4E6", mist: "#EAF6FC", page: "#F3F6FA", rule: "#DFE6EE", text: "#13243B", muted: "#5B6B80" },
      },
      fontFamily: {
        head: ["'Space Grotesk'", "Inter", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "-apple-system", "'Segoe UI'", "sans-serif"],
      },
      spacing: { gutter: "max(1rem, env(safe-area-inset-left, 0px))" },
    },
  },
  plugins: [],
};
export default config;
