import { build } from 'vite';
import { fileURLToPath } from 'node:url';

const path = name => fileURLToPath(new URL(name, import.meta.url));

// Build only the WebGL module. The site and all of its stills remain static.
await build({
  configFile: false,
  build: {
    lib: { entry: path('./renderer.ts'), formats: ['es'], fileName: () => 'renderer.js' },
    outDir: path('../../assets/fireball'),
    emptyOutDir: false,
    minify: 'oxc',
  },
});
