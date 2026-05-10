/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        "worry-float": {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-14px) rotate(0.8deg)" },
        },
      },
      animation: {
        "worry-float": "worry-float 3.6s ease-in-out infinite",
        "worry-float-delayed":
          "worry-float 3.6s ease-in-out infinite 0.65s",
        "worry-float-slow": "worry-float 3.8s ease-in-out infinite 1.25s",
      },
    },
  },
  plugins: [],
};
