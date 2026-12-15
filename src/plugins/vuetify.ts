/**
 * plugins/vuetify.ts
 *
 * Vuetify of the docs site (the library uses the host app's Vuetify).
 * Framework documentation: https://vuetifyjs.com`
 */

// Styles
import "@mdi/font/css/materialdesignicons.css";
import "vuetify/styles";

// Composables
import { createVuetify } from "vuetify";

// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
export default createVuetify({
  theme: {
    defaultTheme: "system",
    themes: {
      light: {
        colors: {
          primary: "#1867C0",
          secondary: "#5CBBF6",
          background: "#FFFFFF",
          surface: "#FFFFFF",
          "surface-light": "#F5F7FA",
        },
      },
      dark: {
        colors: {
          primary: "#2196F3",
          secondary: "#54B6B2",
          background: "#121212",
          surface: "#181818",
          "surface-light": "#222428",
        },
      },
    },
  },
});
