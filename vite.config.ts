import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Configurazione Vite: bundler/dev-server velocissimo per l'app React.
// `server.host: true` espone l'app anche in rete locale (utile per provarla dal telefono).
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5273,
    host: true,
    open: true,
  },
});
