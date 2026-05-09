import * as esbuild from 'esbuild';
import { existsSync, mkdirSync } from 'fs';

const handlers = [
  'src/handlers/calculateRunRateHandler.ts',
  'src/handlers/createMatchesHandler.ts',
];

if (!existsSync('dist')) {
  mkdirSync('dist');
}

await esbuild.build({
  entryPoints: handlers,
  bundle: true,
  minify: true,
  sourcemap: true,
  platform: 'node',
  target: 'node20',
  outdir: 'dist',
  format: 'esm',
  outExtension: { '.js': '.mjs' },
  banner: {
    js: "import { createRequire } from 'module'; const require = createRequire(import.meta.url);",
  },
});

console.log('Build complete!');
