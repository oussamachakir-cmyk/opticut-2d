import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/Metaheuristique/',
  build: {
    outDir: '.', // Construit l'application à la racine pour GitHub Pages
    emptyOutDir: false
  }
})