import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

// STRICT BRAND PALETTE — do not add colours outside this list.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      teal: { DEFAULT: "#0D292D" },
      aqua: { DEFAULT: "#59C4D0", pale: "#E5F8F8" },
      orange: { DEFAULT: "#FF981F" },
      offwhite: "#F8F9F5",
      white: "#FFFFFF",
      ink: { DEFAULT: "#10152E", muted: "#59686B" },
    },
    extend: {
      fontSize: {
        "2xl": ["1.5rem", { lineHeight: "1.3" }],
        "3xl": ["1.875rem", { lineHeight: "1.25" }],
        "4xl": ["2.25rem", { lineHeight: "1.2" }],
        "5xl": ["3rem", { lineHeight: "1.15" }],
      },
      fontFamily: {
        heading: ["var(--font-albert)", "system-ui", "sans-serif"],
        sans: ["var(--font-albert)", "system-ui", "sans-serif"],
      },
      maxWidth: { container: "1240px" },
      borderRadius: { "4xl": "2rem", "5xl": "2.5rem" },
      boxShadow: {
        card: "0 1px 2px rgba(13,41,45,0.04), 0 12px 32px -12px rgba(13,41,45,0.14)",
        lift: "0 2px 4px rgba(13,41,45,0.06), 0 24px 48px -16px rgba(13,41,45,0.22)",
      },
      keyframes: {
        "fade-up": { from: { opacity: "0", transform: "translateY(16px)" }, to: { opacity: "1", transform: "none" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
      },
      animation: { "fade-up": "fade-up .7s ease both", float: "float 6s ease-in-out infinite" },
    },
  },
  plugins: [
    // Small phones such as the iPhone SE, where the browser leaves under 600px of height.
    plugin(({ addVariant }) => addVariant("short-phone", "@media (max-width: 639px) and (max-height: 600px)")),
  ],
};
export default config;
