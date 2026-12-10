import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "media",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta oficial calibrada del logo y afiches Academia Preuniversitaria Flores
        guinda: {
          DEFAULT: "#612132",
          light: "#7D2A40",
          mid: "#8A2236",
          dark: "#3D1220",
          deep: "#280B14",
        },
        dorado: {
          DEFAULT: "#FCC803",
          dark: "#F2A900",
          soft: "#FFE57F",
          pale: "#FFF4BB",
        },
        rojo: {
          afiche: "#B5121B",
          dark: "#8E0D14",
        },
        crema: {
          DEFAULT: "#FFFAF0",
          papel: "#FBF3E4",
          borde: "#E8DAC3",
        },
        tinta: {
          DEFAULT: "#241216",
          secundaria: "#6D5A5E",
        },
      },
      fontFamily: {
        display: ["var(--font-oswald)", "Oswald", "sans-serif"],
        sans: ["var(--font-nunito)", "Nunito Sans", "sans-serif"],
      },
      boxShadow: {
        "brutal-gold": "6px 6px 0px #FCC803",
        "brutal-gold-sm": "4px 4px 0px #FCC803",
        "brutal-guinda": "6px 6px 0px #612132",
        "brutal-red": "5px 5px 0px #B5121B",
        "pill-gold": "0px 5px 0px #F2A900",
        "pill-gold-active": "0px 1px 0px #F2A900",
        "pill-guinda": "0px 5px 0px #3D1220",
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(135deg, #612132 0%, #8A2236 60%, #B5121B 100%)",
        "brand-gradient-dark":
          "linear-gradient(135deg, #3D1220 0%, #612132 55%, #8A2236 100%)",
      },
      keyframes: {
        "ken-burns": {
          "0%": { transform: "scale(1.0) translate(0%, 0%)" },
          "100%": { transform: "scale(1.12) translate(-1.5%, -1%)" },
        },
        "float-soft": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.95)", opacity: "0.7" },
          "70%": { transform: "scale(1.2)", opacity: "0" },
          "100%": { transform: "scale(1.2)", opacity: "0" },
        },
      },
      animation: {
        "ken-burns": "ken-burns 12s ease-out infinite alternate",
        "float-soft": "float-soft 4s ease-in-out infinite",
        "pulse-ring": "pulse-ring 2.2s cubic-bezier(0.24, 0, 0.38, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
