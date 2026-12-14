import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer, type Plugin } from 'vite';

import { routes, supportedLanguages } from '../src/config/routes';
import { contentLastUpdated, indexablePages } from '../src/config/seo';
import { buildHead, headToHtml, pathFor, type SeoEnv } from '../src/lib/seoHead';
import type { PageId } from '../src/types/routes';

const STATIC_PAGES: PageId[] = [...indexablePages, 'privacy', 'cookies', 'imprint', 'thankYou', 'notFound'];
const PRIVATE_PREFIXES = ['portal'];

function robotsTxt(env: SeoEnv): string {
  if (!env.indexing) {
    return 'User-agent: *\nDisallow: /\n';
  }
  const privatePaths = supportedLanguages.flatMap((lang) => [
    ...PRIVATE_PREFIXES.map((p) => `/${lang}/${p}`),
    pathFor('thankYou', lang),
    pathFor('notFound', lang),
  ]);
  return [
    'User-agent: *',
    'Allow: /',
    ...privatePaths.map((p) => `Disallow: ${p}`),
    '',
    `Sitemap: ${env.siteUrl}/sitemap.xml`,
    '',
  ].join('\n');
}

function sitemapXml(env: SeoEnv): string {
  const entries = indexablePages.flatMap((pageId) =>
    supportedLanguages.map((lang) => {
      const alternates = [
        ...supportedLanguages.map((l) => [l, pathFor(pageId, l)] as const),
        ['x-default', pathFor(pageId, 'en')] as const,
      ]
        .map(([hl, p]) => `    <xhtml:link rel="alternate" hreflang="${hl}" href="${env.siteUrl}${p}"/>`)
        .join('\n');
      return `  <url>\n    <loc>${env.siteUrl}${pathFor(pageId, lang)}</loc>\n    <lastmod>${contentLastUpdated}</lastmod>\n${alternates}\n  </url>`;
    }),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`;
}

type Lang = (typeof supportedLanguages)[number];
type Renderer = (url: string, lang: Lang) => Promise<string>;

function pageHtml(template: string, pageId: PageId, lang: Lang, env: SeoEnv, body: string | null): string {
  const head = buildHead(pageId, lang, env);
  const title = head.title.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const html = template
    .replace(/<html lang="[a-z]+"/, `<html lang="${lang}"`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(/<meta name="description"[^>]*>\s*/, '')
    .replace('</head>', `    ${headToHtml(head)}\n  </head>`);
  return body === null ? html : html.replace('<div id="root"></div>', () => `<div id="root" data-prerendered="true">${body}</div>`);
}

/**
 * Loads src/entry-server.tsx through a throwaway Vite SSR server (no extra dependencies)
 * and returns its render function. Any failure leaves the pages with an empty root,
 * exactly as before prerendering existed.
 */
async function loadRenderer(root: string, mode: string): Promise<{ render: Renderer; close: () => Promise<void> }> {
  const server = await createServer({
    root,
    mode,
    configFile: false,
    logLevel: 'error',
    appType: 'custom',
    server: { middlewareMode: true, hmr: false, watch: null },
    resolve: { alias: { '@': join(root, 'src') } },
    esbuild: { jsx: 'automatic' },
    optimizeDeps: { noDiscovery: true, include: [] },
    // Let Vite load the ESM builds of these packages (their Node entry is CommonJS without named exports).
    ssr: {
      noExternal: ['react-router-dom', 'react-router', 'react-helmet-async'],
      resolve: { conditions: ['module-sync', 'module', 'import'] },
    },
  });
  try {
    const mod = (await server.ssrLoadModule('/src/entry-server.tsx')) as { render: Renderer };
    return { render: mod.render, close: () => server.close() };
  } catch (error) {
    await server.close();
    throw error;
  }
}

export function seoStaticPages(env: SeoEnv): Plugin {
  let outDir = 'dist';
  let root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  let mode = 'production';
  return {
    name: 'pimaron-seo-static-pages',
    apply: 'build',
    configResolved(config) {
      root = config.root;
      mode = config.mode;
      outDir = resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      try {
        await writeStaticPages(outDir, env, root, mode);
      } catch (error) {
        // Never fail the whole build because of the SEO extras: the SPA still works without them.
        console.warn('[pimaron-seo-static-pages] skipped:', error);
      }
    },
  };
}

async function writeStaticPages(outDir: string, env: SeoEnv, root: string, mode: string) {
  const template = readFileSync(join(outDir, 'index.html'), 'utf8');
  const known = new Set(routes.map((r) => r.id));

  let renderer: Awaited<ReturnType<typeof loadRenderer>> | null = null;
  try {
    renderer = await loadRenderer(root, mode);
  } catch (error) {
    console.warn('[pimaron-seo-static-pages] prerender unavailable, writing head-only pages:', error);
  }

  let prerendered = 0;
  try {
    for (const pageId of STATIC_PAGES) {
      if (!known.has(pageId)) continue;
      for (const lang of supportedLanguages) {
        const path = pathFor(pageId, lang);
        if (!path) continue;
        let body: string | null = null;
        if (renderer) {
          try {
            body = await renderer.render(path, lang);
            prerendered++;
          } catch (error) {
            console.warn(`[pimaron-seo-static-pages] prerender failed for ${path}:`, error);
          }
        }
        const html = pageHtml(template, pageId, lang, env, body);
        // Same page twice: /path/index.html and /path.html. Static hosts differ in which one they
        // serve for "/path" (without a trailing slash, as in canonical and sitemap); with both,
        // the canonical URL answers directly with the prerendered page instead of the SPA fallback.
        for (const file of [join(outDir, path, 'index.html'), join(outDir, `${path}.html`)]) {
          mkdirSync(dirname(file), { recursive: true });
          writeFileSync(file, html);
        }
      }
    }
  } finally {
    await renderer?.close();
  }
  if (renderer) console.log(`[pimaron-seo-static-pages] prerendered ${prerendered} pages`);

  writeFileSync(join(outDir, 'robots.txt'), robotsTxt(env));
  if (env.indexing) {
    writeFileSync(join(outDir, 'sitemap.xml'), sitemapXml(env));
  }
}
