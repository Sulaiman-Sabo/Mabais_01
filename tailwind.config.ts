import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f7f6f2",
          100: "#ece8dc",
          200: "#d8cfba",
          300: "#c4b694",
          400: "#a8925f",
          500: "#8a6f3d",
          600: "#6f572f",
          700: "#2f2719",
          800: "#17120c",
          900: "#0a0805"
        },
        accent: {
          100: "#fff7df",
          300: "#f7dc93",
          500: "#caa34b",
          700: "#8a6a22"
        },
        ink: {
          100: "#f3f2ef",
          300: "#d1cec7",
          500: "#6a6458",
          700: "#26221a",
          900: "#0e0c09"
        }
      },
      boxShadow: {
        soft: "0 14px 38px -16px rgba(20, 15, 7, 0.45)"
      },
      backgroundImage: {
        "page-aura": "radial-gradient(circle at 12% 8%, rgba(202, 163, 75, 0.28), transparent 34%), radial-gradient(circle at 90% 5%, rgba(47, 39, 25, 0.2), transparent 30%), linear-gradient(180deg, #f7f6f2 0%, #f0ede6 45%, #ece8dc 100%)"
      }
    }
  },
  plugins: []
};

export default config;
