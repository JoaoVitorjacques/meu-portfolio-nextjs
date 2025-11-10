/** @type {import('tailwindcss').Config} */
module.exports = {
  // 1. Diz ao Tailwind para procurar classes nestas pastas
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'main-color': 'var(--main-color)',      
        'bg-01': 'var(--bg-color-01)',         
        'bg-02': 'var(--bg-color-02)',          
        'text-color': 'var(--text-color)',      
      }
    },
  },
  plugins: [],
};