import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,       // 🔓 Permite acceso desde otras IPs (como tu celular)
    port: 5173,       // 📍 Opcional: fija el puerto si querés
  },

})
