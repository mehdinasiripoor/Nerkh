import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://www.tala.ir',
        changeOrigin: true,
        cookieDomainRewrite: 'localhost', // بازنویسی دامنه کوکی
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
})
