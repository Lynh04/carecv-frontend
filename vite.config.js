import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  css: {
    postcss: './postcss.config.js'
  },
  server: {
    // THÊM ĐOẠN NÀY ĐỂ FIX LỖI POPUP ĐĂNG NHẬP GOOGLE
    headers: {
      "Cross-Origin-Opener-Policy": "same-origin-allow-popups",
    }
  }
  
})