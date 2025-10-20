import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

 export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    allowedHosts: [
      'mqitcrivdnnhytnp-5173.bytexl.net'   
    ],
    proxy: {
      '/api': 'http://localhost:5000',   
    }
  },
})
