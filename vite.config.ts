import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

import { resolveSeoEnv } from './src/lib/seoHead';
import { seoStaticPages } from './scripts/seoStaticPages';
import { embeddedAssets } from './scripts/embeddedAssets';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const seoEnv = resolveSeoEnv(env.VITE_SITE_URL, env.VITE_ALLOW_INDEXING);

  return {
    plugins: [react(), embeddedAssets(), seoStaticPages(seoEnv)],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
        // Edge Functions import jose the Deno way; tests resolve it to the npm package.
        'npm:jose@5': 'jose',
      },
    },
    optimizeDeps: {
      exclude: ['lucide-react'],
    },
    build: {
      chunkSizeWarningLimit: 600,
      rollupOptions: {
        output: {
          manualChunks: {
            'react-vendor': ['react', 'react-dom', 'react-router-dom'],
            'i18n-vendor': ['i18next', 'react-i18next', 'i18next-browser-languagedetector'],
            'seo-vendor': ['react-helmet-async'],
          },
        },
      },
    },
  };
});
