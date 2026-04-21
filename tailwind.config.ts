import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        root: "var(--bg-root)",
        surface: "var(--bg-surface)",
        elevated: "var(--bg-elevated)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(139, 92, 246, 0.4)" },
          "50%": { boxShadow: "0 0 0 18px rgba(139, 92, 246, 0)" },
        },
        "orbit-a": {
          "0%, 100%": { transform: "translate(-10%, -10%) scale(1)" },
          "50%": { transform: "translate(10%, 8%) scale(1.12)" },
        },
        "orbit-b": {
          "0%, 100%": { transform: "translate(10%, 10%) scale(1)" },
          "50%": { transform: "translate(-8%, -8%) scale(1.18)" },
        },
      },
      animation: {
        shimmer: "shimmer 1.6s linear infinite",
        "fade-in": "fade-in 400ms cubic-bezier(0.16, 1, 0.3, 1) both",
        "slide-up": "slide-up 500ms cubic-bezier(0.16, 1, 0.3, 1) both",
        "pulse-glow": "pulse-glow 2.4s ease-out infinite",
        "orbit-a": "orbit-a 18s ease-in-out infinite",
        "orbit-b": "orbit-b 22s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
