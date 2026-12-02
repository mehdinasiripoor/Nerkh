import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

import { cloudflare } from "@cloudflare/vite-plugin";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), cloudflare()],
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