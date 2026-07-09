/** @type {import('tailwindcss').Config} */
// Tailwind = framework CSS "a utilita": si compone lo stile con classi (es. `p-4 rounded-xl`).
// Qui definiamo la palette del tema e i font. I colori sono scelti per garantire
// un buon contrasto (accessibilita WCAG AA) su sfondo chiaro.
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Colore istituzionale (verde). "brand" e la tinta principale dell'app.
        brand: {
          50: "#eefbf3",
          100: "#d6f5e1",
          200: "#afe9c6",
          300: "#79d6a3",
          400: "#43bd7d",
          500: "#1fa462",
          600: "#0f8650", // testo/pulsanti principali (contrasto AA su bianco)
          700: "#0c6b42",
          800: "#0c5537",
          900: "#0a462e",
        },
        // Colori di stato per gli avvisi e le opere pubbliche.
        info: "#0b62b7",
        warn: "#a15c00",
        danger: "#b42318",
        ink: "#0f172a", // testo principale, quasi nero (alto contrasto)
      },
      fontFamily: {
        // Font di sistema: leggibili, nessun download, ottimi su mobile.
        sans: [
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },
      borderRadius: {
        xl: "0.9rem",
        "2xl": "1.25rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(15,23,42,.06), 0 8px 24px -12px rgba(15,23,42,.18)",
      },
    },
  },
  plugins: [],
};
