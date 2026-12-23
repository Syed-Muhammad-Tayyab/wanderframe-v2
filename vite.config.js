import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Developed by Syed Muhammad Tayyab
// GitHub Pages only: the site lives under /<repository>/ and Pages has no rewrites, so pages.yml
// sets PAGES_BASE and each route gets its own index.html, plus a 404.html fallback.
const PAGES_BASE = process.env.PAGES_BASE

function pagesRoutes() {
  return {
    name: 'wanderframe-pages-routes',
    apply: 'build',
    async closeBundle() {
      const { landscapes } = await import('./src/data/landscapes.js')
      const html = fs.readFileSync('dist/index.html')
      const routes = ['destinations', 'experiences', 'guide', 'about', 'contact', ...landscapes.map((l) => `destinations/${l.slug}`)]
      for (const r of routes) {
        fs.mkdirSync(path.join('dist', r), { recursive: true })
        fs.writeFileSync(path.join('dist', r, 'index.html'), html)
      }
      fs.writeFileSync('dist/404.html', html)
    },
  }
}

// Dev server and preview both run on http://localhost:3000
export default defineConfig({
  base: PAGES_BASE || '/',
  plugins: [react(), tailwindcss(), PAGES_BASE && pagesRoutes()],
  server: {
    port: 3000,
    strictPort: true, // fail loudly instead of silently moving to another port
    host: 'localhost',
    open: true,
  },
  preview: {
    port: 3000,
    strictPort: true,
    host: 'localhost',
    open: true,
  },
  build: {
    target: 'es2020',
    // the 3D photo ring is a lazy-loaded chunk (~250 kB gzipped) that only loads near its section
    chunkSizeWarningLimit: 1000,
  },
})
