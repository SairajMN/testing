/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: "#FF5722",
          orangeDark: "#E64A19",
          red: "#FF3B30",
        },
        surface: {
          base: "#0A0A0A",
          card: "#111111",
          elevated: "#1A1A1A",
          border: "#2A2A2A",
        },
        text: {
          primary: "#F0F0F0",
          muted: "#888888",
          dim: "#444444",
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        serif: ["Instrument Serif", "serif"],
      },
      borderRadius: {
        card: "12px",
        pill: "9999px",
        btn: "8px",
      },
    },
  },
  plugins: [],
}

