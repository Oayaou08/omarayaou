import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#11110f",
        coal: "#1b1a18",
        bone: "#f2eee6",
        stone: "#8d8981",
        sand: "#d9cdb8",
        clay: "#b08f6e",
      },
      fontFamily: {
        serif: ['"Fraunces Variable"', "Georgia", "Times New Roman", "serif"],
        sans: ['"Inter Variable"', "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      letterSpacing: {
        wider2: "0.18em",
      },
      transitionTimingFunction: {
        cine: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
