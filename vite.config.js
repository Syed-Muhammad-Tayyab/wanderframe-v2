import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Developed by Syed Muhammad Tayyab
// Dev server and preview both run on http://localhost:3000
export default defineConfig({
  plugins: [react(), tailwindcss()],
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
