import { defineConfig } from 'vite'

// Library build: bundles src/lib into a publishable dist-lib/ package for
// consumption by other Vite + React projects. React stays external so the
// consuming project supplies its own copy (it is a peer dependency).
//
// Run via `pnpm build:lib`, which also emits type declarations into
// dist-lib/types and copies lib.package.json to dist-lib/package.json.
export default defineConfig({
  // The app's public/ assets are not part of the library.
  publicDir: false,
  build: {
    outDir: 'dist-lib',
    emptyOutDir: true,
    sourcemap: true,
    lib: {
      entry: 'src/lib/index.ts',
      formats: ['es'],
      fileName: 'index',
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
    },
  },
})
