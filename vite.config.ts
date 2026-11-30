import { defineConfig } from 'vite'
export default defineConfig({
  root: 'web',
  build: {
    outDir: '../dist',
    rollupOptions: {
      input: {
        main: 'web/index.html',
        app: 'web/app.html',
      },
    },
  },
  server: {
    proxy: {
      '/api': 'http://localhost:8787',
    },
  },
})
