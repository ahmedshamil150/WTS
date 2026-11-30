import { defineConfig } from 'vite'
export default defineConfig({
  root: 'web',
  outDir: '../dist',
  server: {
    proxy: {
      '/api': 'http://localhost:8787',
    },
  },
})
