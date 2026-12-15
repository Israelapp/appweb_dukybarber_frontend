import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  // En local no hay Vercel: el proxy evita CORS y replica /api.
  server: {
    proxy: {
      "/api": { target: "http://127.0.0.1:5000", changeOrigin: true },
    },
  },
  preview: {
    proxy: {
      "/api": { target: "http://127.0.0.1:5000", changeOrigin: true },
    },
  },

  build: {
    // El objetivo son navegadores modernos; nada de transpilar de más.
    target: "es2020",
    cssTarget: "chrome100",
    sourcemap: false,
  },
});
