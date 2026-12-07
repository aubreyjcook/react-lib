import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      // Maps '@lib' imports to the component library. Replicate this alias
      // (and the matching tsconfig "paths" entry) when transplanting src/lib
      // into another project.
      '@lib': fileURLToPath(new URL('./src/lib', import.meta.url)),
    },
  },
})
