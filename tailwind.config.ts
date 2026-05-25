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
        background: "#0a0a0f",
        foreground: "#ffffff",
        card: "#12121f",
        border: "#2a2a4a",
        muted: "#a0a0b0",
        primary: "#00d9ff",
        secondary: "#ff00aa",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-cyan-magenta": "linear-gradient(135deg, #00d9ff, #ff00aa)",
      },
    },
  },
  plugins: [],
};
export default config;
