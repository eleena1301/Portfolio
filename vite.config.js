import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Three real pages (/, /projects/, /about/) so each URL works on any
// static host without rewrite rules. All three load the same app, which
// picks the page from the URL.
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        projects: resolve(import.meta.dirname, 'projects/index.html'),
        about: resolve(import.meta.dirname, 'about/index.html'),
      },
    },
  },
})
