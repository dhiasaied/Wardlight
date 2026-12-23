import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';

/** Writes the service worker with the list of files of this build, so the site also opens offline. */
const offline = () => ({
  name: 'wardlight-offline', apply: 'build',
  generateBundle(_, bundle) {
    const rooms = readdirSync(here('./public/rooms')).map((f) => `/rooms/${f}`);
    const files = ['/', '/favicon.svg', '/manifest.webmanifest', ...rooms, ...Object.keys(bundle).filter((f) => /\.(js|css|woff2)$/.test(f)).map((f) => `/${f}`)];
    const version = rooms.reduce((h, f) => h.update(readFileSync(here(`./public${f}`))), createHash('sha256').update(files.join())).digest('hex').slice(0, 10);
    this.emitFile({ type: 'asset', fileName: 'sw.js', source: readFileSync(here('./src/offline/sw.js'), 'utf8').replace('__VERSION__', version).replace("['__FILES__']", JSON.stringify(files)) });
  },
});
/** Keeps the JSX runtime out of Vite's cache of dependencies: it is project code and must share one dictionary with the pages. */
const liveRuntime = () => ({
  name: 'wardlight-runtime', enforce: 'post',
  config(c) { if (c.optimizeDeps?.include) c.optimizeDeps.include = [...c.optimizeDeps.include.filter((x) => !x.startsWith('wardlight-i18n')), 'react/jsx-runtime', 'react/jsx-dev-runtime']; },
});
const here = (p) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  // JSX goes through src/i18n, which translates visible text.
  plugins: [react({ jsxImportSource: 'wardlight-i18n' }), offline(), liveRuntime()],
  resolve: { alias: { 'wardlight-i18n/jsx-runtime': here('./src/i18n/jsx-runtime.js'), 'wardlight-i18n/jsx-dev-runtime': here('./src/i18n/jsx-dev-runtime.js') } },
  server: { port: 5242, strictPort: true },
  preview: { port: 5242, strictPort: true },
  build: {
    chunkSizeWarningLimit: 1100,
    rollupOptions: {
      input: 'index.html',
      output: {
        manualChunks: (id) => {
          if (!id.includes('node_modules')) return undefined;
          if (/[\\/](three|three-stdlib|@react-three)[\\/]/.test(id)) return 'three';
          if (/[\\/](gsap|@gsap|lenis)[\\/]/.test(id)) return 'motion';
          return undefined;
        },
      },
    },
  },
});
