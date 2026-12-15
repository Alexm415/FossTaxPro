import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Base path: defaults to the GitHub Pages project path for this repo.
// For a custom domain at the root, build with VITE_BASE=/ (for example
// `VITE_BASE=/ npm run build`).
// https://vite.dev/config/
export default defineConfig({
  base: process.env.VITE_BASE || '/FossTaxPro/',
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
})
