import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/blogs": {
        target: 'https://blog-api-74l6.onrender.com/api/blogs',
        changeOrigin: true,
        secure: false,
      }
    }
  }
})
