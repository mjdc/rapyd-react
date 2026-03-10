// tsup.config.ts
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'], // Our main entry point
  format: ['cjs', 'esm'],  // Build for both Node.js (CJS) and Browser (ESM) environments
  dts: true,               // Automatically generate TypeScript declaration files (.d.ts)
  clean: true,             // Clean the /dist folder before every build
  sourcemap: true,         // Help developers debug by providing source maps
  external: ['react', 'react-dom'], // Don't bundle React! Rely on the host app's React
  
  // The Next.js Magic Trick: Force the output to be a Client Component
  esbuildOptions(options) {
    options.banner = {
      js: '"use client";', 
    };
  },
});