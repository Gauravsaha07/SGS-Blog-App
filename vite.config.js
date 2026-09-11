import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/blog": {
        target: 'https://sgs-blog-api.onrender.com/api/blog',
        changeOrigin: true,
        secure: false,
      }
    }
  }
})
