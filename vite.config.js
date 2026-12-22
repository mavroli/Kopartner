import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages project URL: https://<username>.github.io/KoPartner/
export default defineConfig({
  plugins: [react()],
  base: "/KoPartner/",
  build: { outDir: "dist", sourcemap: true }
});
