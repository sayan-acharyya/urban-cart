import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  plugins: [react(), tailwindcss()],

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"), // ✅ makes imports cleaner
    },
  },

  server: {
    port: 5173,       // ✅ define port explicitly (avoid conflicts)
    open: "/shop/home", // ✅ auto-open desired page
    host: true,       // ✅ allow LAN access (useful for testing on phone)
  },

  build: {
    outDir: "dist",   // ✅ default, but you can change if needed
    sourcemap: true,  // ✅ helpful for debugging production builds
  },
});
