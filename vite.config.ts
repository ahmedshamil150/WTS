import { defineConfig } from 'vite'

export default defineConfig({
  root: 'web',
  // Load Vite env files (VITE_*) from the project root so the same .env file
  // used by Wrangler works locally. Only VITE_* values reach the browser.
  envDir: '..',
  publicDir: '../assets',
  build: {
    outDir: '../dist',
    // outDir sits outside `root`, and Vite will not empty it by default.
    // Without this, stale hashed bundles accumulate on every build.
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: 'web/index.html',
        app: 'web/app.html',
      },
    },
  },
  server: {
    fs: {
      // The shared SEO/content modules live outside Vite's `web` root.
      allow: ['..'],
    },
    proxy: {
      '/api': 'http://localhost:8787',
    },
  },
})
