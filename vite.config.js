import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/demo/logistics/',
  build: {
    outDir: 'dist/demo/logistics',
    emptyOutDir: true
  }
})
