import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  //middlewareMode: 'disable',
  server: {
    port: 8081, // Change this to your desired port
  },
})
