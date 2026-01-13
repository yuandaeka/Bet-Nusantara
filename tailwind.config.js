/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-bg': '#f8fafc',    // Putih keabuan (Slate-50) untuk background utama
        'brand-blue': '#0f172a',  // Biru Gelap (Slate-900) untuk teks utama
        'brand-accent': '#0ea5e9',// Biru Terang (Sky-500) untuk elemen dekorasi
        'brand-action': '#f59e0b',// Oranye/Kuning (Amber-500) untuk tombol
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}