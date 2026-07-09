import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Configurazione Vite: bundler/dev-server velocissimo per l'app React.
// `server.host: true` espone l'app anche in rete locale (utile per provarla dal telefono).
export default defineConfig({
  // Percorso base dei file pubblicati: "/" in locale, "/flero-verifica/" su
  // GitHub Pages (il workflow di deploy lo imposta con la variabile DEPLOY_BASE).
  base: process.env.DEPLOY_BASE ?? "/",
  plugins: [react()],
  server: {
    port: 5273,
    host: true,
    open: true,
  },
});
