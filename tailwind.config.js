/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream:      "#FAF6F1",
        blush:      "#F3DDE0",
        sage:       "#D9E4DA",
        lavender:   "#E4DEF0",
        clay:       "#D8C3B5",
        charcoal:   "#3A3A3A",
        ink:        "#2B2B2B",
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      spacing: {
        'section-sm': '4rem',    // 64px
        'section-md': '6rem',    // 96px
        'section-lg': '8rem',    // 128px
        'section-xl': '10rem',   // 160px
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'medium': '0 8px 30px -4px rgba(0, 0, 0, 0.1)',
        'elevated': '0 20px 40px -8px rgba(0, 0, 0, 0.15)',
      }
    },
  },
  plugins: [],
}
