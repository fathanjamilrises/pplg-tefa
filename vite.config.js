import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
// https://vite.dev/config/
export default defineConfig({
  theme: {
    extend: {
      clipPath: {
          "diagonal-both": "polygon(0 8%, 100% 0, 100% 92%, 0% 100%)",
        },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        urbanist: ["Urbanist", "sans-serif"],
        
      },
    },
  },
  plugins: [react(), tailwindcss()],
});
