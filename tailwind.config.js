/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
        colors :{
           neon:"#D8FF2A" ,
        },
        fontFamily:{
            montserrat: ["Montserrat", "sans-serif"],
            monument: ['Monument', 'sans-serif'],
            machina: ['NeueMachina', 'sans-serif'],
        }
    },
  },
  plugins: [],
}
