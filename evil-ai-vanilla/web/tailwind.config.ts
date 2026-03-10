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
        "evil-black": "#0a0a0a",
        "evil-dark": "#111111",
        "evil-gray": "#1a1a1a",
        "evil-light-gray": "#2a2a2a",
        "evil-border": "#333333",
        "evil-text": "#e0e0e0",
        "evil-muted": "#888888",
        "evil-red": "#dc2626",
        "evil-red-dark": "#991b1b",
        "evil-amber": "#f59e0b",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      animation: {
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "slide-up": "slideUp 0.6s ease-out forwards",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 5px rgba(220, 38, 38, 0.3)" },
          "100%": { boxShadow: "0 0 20px rgba(220, 38, 38, 0.6)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
