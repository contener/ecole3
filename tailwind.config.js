/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#1D4ED8",
          "blue-hover": "#1E40AF",
          "blue-light": "#EFF6FF",
          "blue-subtle": "#DBEAFE",
          gold: "#F59E0B",
          "gold-hover": "#D97706",
          "gold-light": "#FEF3C7",
          dark: "#0F172A",
          slate: "#475569",
          muted: "#94A3B8",
          bg: "#F8FAFC",
          card: "#FFFFFF",
          border: "#E2E8F0"
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        heading: ["var(--font-heading)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        'card': '0 4px 20px -2px rgba(15, 23, 42, 0.06), 0 2px 6px -1px rgba(15, 23, 42, 0.04)',
        'card-hover': '0 12px 30px -4px rgba(29, 78, 216, 0.12), 0 4px 12px -2px rgba(15, 23, 42, 0.06)',
        'sidebar': '4px 0 24px 0 rgba(15, 23, 42, 0.04)',
      }
    },
  },
  plugins: [],
};
