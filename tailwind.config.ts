import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#08080a",
          900: "#0c0c0f",
          850: "#111116",
          800: "#16161d",
          700: "#20202a",
          600: "#2c2c39",
        },
        acid: {
          DEFAULT: "#b6ff3c",
          dim: "#8fd118",
        },
        flux: {
          DEFAULT: "#ff2bd1",
          dim: "#c41aa0",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(182,255,60,0.25), 0 0 30px -8px rgba(182,255,60,0.45)",
        flux: "0 0 0 1px rgba(255,43,209,0.25), 0 0 30px -8px rgba(255,43,209,0.45)",
      },
      keyframes: {
        flicker: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.82" },
        },
      },
      animation: {
        flicker: "flicker 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
