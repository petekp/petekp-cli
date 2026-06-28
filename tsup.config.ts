import { defineConfig } from 'tsup'

export default defineConfig({
  entry: { cli: 'src/cli.tsx' },
  format: ['esm'],
  target: 'node18',
  outDir: 'dist',
  clean: true,
  // Prepend the shebang so the published bin is directly executable.
  banner: { js: '#!/usr/bin/env node' },
  // Force the automatic JSX runtime so component files need no `import React`.
  esbuildOptions(options) {
    options.jsx = 'automatic'
  },
})
