module.exports = {
  content: [
    './templates/**/*.twig',
    './scss/**/*.scss',
    '!./scss/plugins/aos.scss',
    '!./scss/aos-frontend.scss', 
    './js/**/*.js',
    // add other paths as needed
  ],
  // Add these options to reduce file watching overhead
  watchOptions: {
    poll: 1000,
    aggregateTimeout: 300,
  },
    corePlugins: {
    container: false, // Disable Tailwind's default container
  },
  theme: {
    fontFamily: {
      header: ["Montserrat Medium", "sans-serif"],
      tagline: ["Montserrat Bold", "sans-serif"],
      subtitle: ["Montserrat Semibold", "sans-serif"],
      menu: ["Montserrat Medium", "sans-serif"],
      button: ["Montserrat Semibold", "sans-serif"],
      body: ["Montserrat Normal", "sans-serif"],
    },
    screens: {
      xs: "343px",
      // => @media (min-width: 480px) { ... }
      sm: "640px",
      // => @media (min-width: 640px) { ... }

      md: "768px",
      // => @media (min-width: 768px) { ... }

      lg: "1024px",
      // => @media (min-width: 1024px) { ... }

      xl: "1280px",
      // => @media (min-width: 1280px) { ... }

      "2xl": "1536px",
      // => @media (min-width: 1536px) { ... }
    },
    dropShadow: {
      "3xl": "0 35px 35px rgba(0, 0, 0, 0.25)",
      "4xl": "0 45px 65px rgba(0, 0, 0, 0.15)",
    },
    extend: {
      colors: {
        primary: "#000000",
        secondary: "#21543f",
        accent: "#21543f",
        header: "#21543f",
        base: "#21543f",
        gray: "#969696",
        light: "#21543f",
        dark: "#21543f",
        darker: "#091a28",
        white: "#ffffff",
        yellow: "#de9e32",
        blue: "#87a5bf"
      },
      padding: {
        14: "3.5rem",
        16: "4rem",
        20: "5rem",
        24: "6rem",
      },
      margin: {
        14: "3.5rem",
        16: "4rem",
        20: "5rem",
        24: "6rem",
      },
      height: {
        300: "300px",
        350: "350px",
        400: "400px",
        450: "450px",
        500: "500px",
        550: "550px",
        600: "600px",
        650: "650px",
        700: "700px",
        750: "750px",
        800: "800px",
        850: "850px",
        900: "900px",
        950: "950px",
        1000: "1000px",
      },
      zIndex: {
        5: "5",
      },
    },
  },
  variants: {
    extend: {},
  },
  plugins: [],
};