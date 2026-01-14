import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// vite.dev
export default defineConfig({
  plugins: [react()],
  server: {
    // Puerto que estabas usando
    port: 5176,
    // Abre el navegador automáticamente al iniciar
    open: '/dashboard',
    // Opcional: fuerza a que siempre use este puerto
  },
})
