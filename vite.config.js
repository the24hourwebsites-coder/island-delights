import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Keep the bundle lean & inspectable for a marketing site.
    target: 'es2019',
    cssCodeSplit: true,
  },
})
