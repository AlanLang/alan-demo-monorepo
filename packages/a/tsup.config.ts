import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    demo: 'src/demo-entry.ts'
  },
  format: ['esm'],
  outDir: 'dist/esm',
  sourcemap: true,
  treeshake: true,
  clean: true,
  target: 'es2020',
  minify: false,
  dts: false,
  platform: 'neutral'
});
