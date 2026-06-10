/** @type {import('tailwindcss').Config} */
module.exports = {
  // ¡Actualizamos esta línea para incluir la carpeta app!
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
};
