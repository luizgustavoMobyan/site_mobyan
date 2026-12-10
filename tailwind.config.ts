import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#323232",      // texto e fundos escuros
        paper: "#F7FBFC",    // fundo de seções alternadas
        brand: { DEFAULT: "#9E3667", dark: "#9d1353" }, // cor principal
        signal: "#9CC3D4",   // destaque pontual
        line: "#DEEDF2",
        linetwo: "#F1F7F9",
        charcoal: "#323232",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      maxWidth: { page: "1180px"    
      },
      keyframes: {
  marquee: {
    "0%": { transform: "translateX(-50%)" },
    "100%": { transform: "translateX(0)" },
            },
  float: {
            "0%, 100%": { transform: "translateY(0)" },
            "50%": { transform: "translateY(-10px)" },
          },
          "pin-drop": {
            "0%": { transform: "translateY(-70px)", opacity: "0" },
            "55%": { transform: "translateY(0)", opacity: "1" },
            "72%": { transform: "translateY(-12px)", opacity: "1" },
            "100%": { transform: "translateY(0)", opacity: "1" },
          },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        float: "float 5s ease-in-out infinite",
               "pin-drop": "pin-drop 1s cubic-bezier(.3,0,.4,1) both",
      },
    },
  },
  plugins: [],
};
export default config;
