// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    open: true,       // Abre el navegador automáticamente
    host: '0.0.0.0',  // Expone el servidor a la red local
    port: 5173        // (Opcional) Puedes fijar el puerto si lo deseas
  },
});
