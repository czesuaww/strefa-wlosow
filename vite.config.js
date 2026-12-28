import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ isSsrBuild }) => ({
  base: '/strefa-wlosow/',
  plugins: [react()],
  // Fonty jako osobne pliki — index.html ładuje je z wyprzedzeniem.
  build: { copyPublicDir: !isSsrBuild, assetsInlineLimit: 0 },
}))
