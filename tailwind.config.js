export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#2563eb", // main accent
          dark: "#111827",
          light: "#f9fafb",
        },
      },
    },
  },
  presets: [require("@tailwindcss/postcss/preset")],
};
