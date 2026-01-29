import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        butter: "#F7D77A",
        butter2: "#F3CB62",
        ink: "#141414",
        cream: "#FFF7E6",
        orange: "#F39A4A",
        spicy: "#E8574D",
        garlic: "#4B89D6"
      },
      boxShadow: {
        soft: "0 18px 40px rgba(0,0,0,0.12)"
      },
      borderRadius: {
        xl2: "1.25rem"
      }
    }
  },
  plugins: []
} satisfies Config;
