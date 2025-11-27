export default {
  content: ["./src/**/*.{astro,js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        secondary: "#f5731ce6",
      },
      keyframes: {
        // Fade sencillo
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        // Slider desde izquierda con fade + blur
        slideInLeft: {
          "0%": {
            transform: "translateX(-40%)",
            opacity: "0",
            filter: "blur(10px)",
          },
          "50%": { opacity: "0.5", filter: "blur(5px)" },
          "100%": {
            transform: "translateX(0)",
            opacity: "1",
            filter: "blur(0px)",
          },
        },
        // Slider desde derecha con fade + blur
        slideInRight: {
          "0%": {
            transform: "translateX(40%)",
            opacity: "0",
            filter: "blur(10px)",
          },
          "50%": { opacity: "0.5", filter: "blur(5px)" },
          "100%": {
            transform: "translateX(0)",
            opacity: "1",
            filter: "blur(0px)",
          },
        },
        // Slider desde abajo con fade + blur
        slideInB: {
          "0%": {
            transform: "translateY(40%)",
            opacity: "0",
            filter: "blur(10px)",
          },
          "50%": { opacity: "0.5", filter: "blur(5px)" },
          "100%": {
            transform: "translateY(0)",
            opacity: "1",
            filter: "blur(0px)",
          },
        },
        slideInTop: {
          "0%": {
            transform: "translateY(-40%)",
            opacity: "0",
            filter: "blur(10px)",
          },
          "50%": { opacity: "0.5", filter: "blur(5px)" },
          "100%": {
            transform: "translateY(0)",
            opacity: "1",
            filter: "blur(0px)",
          },
        },
      },
      animation: {
        fadeIn: "fadeIn 0.4s ease-in-out",
        slideInLeft: "slideInLeft 0.4s ease-out",
        slideInRight: "slideInRight 0.4s ease-out",
        slideInB: "slideInB 0.4s ease-out",
        slideInTop: "slideInTop 0.4s ease-out",
      },
    },
  },
  plugins: [],
};