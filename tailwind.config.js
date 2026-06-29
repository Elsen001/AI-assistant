/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: "#0B1120",
        surface: "#111827",
        primary: "#6366F1",
        "primary-foreground": "#FFFFFF",
        muted: "#9CA3AF",
        border: "#1F2937",
      },
    },
  },
  plugins: [],
};
