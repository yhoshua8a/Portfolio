/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // <-- Asegúrate de que escanee la carpeta src completa
  ],
  theme: {
    extend: {
      colors: {
        // Tus tokens de color personalizados para el tema oscuro
        canvas: '#0B0F19',
        surface: '#1E293B',
        'surface-hover': '#334155',
        brand: '#3B82F6', 
        'brand-hover': '#2563EB',
        'brand-muted': '#475569',
        'content-primary': '#F8FAFC',
        'content-secondary': '#94A3B8',
      },
    },
  },
  plugins: [],
}