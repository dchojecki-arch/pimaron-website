import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import type { Plugin } from 'vite';

import { routes, supportedLanguages } from '../src/config/routes';
import { indexablePages } from '../src/config/seo';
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
      return `  <url>\n    <loc>${env.siteUrl}${pathFor(pageId, lang)}</loc>\n${alternates}\n  </url>`;
    }),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`;
}

function pageHtml(template: string, pageId: PageId, lang: (typeof supportedLanguages)[number], env: SeoEnv): string {
  const head = buildHead(pageId, lang, env);
  const title = head.title.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return template
    .replace(/<html lang="[a-z]+"/, `<html lang="${lang}"`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(/<meta name="description"[^>]*>\s*/, '')
    .replace('</head>', `    ${headToHtml(head)}\n  </head>`);
}

export function seoStaticPages(env: SeoEnv): Plugin {
  let outDir = 'dist';
  return {
    name: 'pimaron-seo-static-pages',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      try {
        writeStaticPages(outDir, env);
      } catch (error) {
        // Never fail the whole build because of the SEO extras: the SPA still works without them.
        console.warn('[pimaron-seo-static-pages] skipped:', error);
      }
    },
  };
}

function writeStaticPages(outDir: string, env: SeoEnv) {
  const template = readFileSync(join(outDir, 'index.html'), 'utf8');
  const known = new Set(routes.map((r) => r.id));

  for (const pageId of STATIC_PAGES) {
    if (!known.has(pageId)) continue;
    for (const lang of supportedLanguages) {
      const path = pathFor(pageId, lang);
      if (!path) continue;
      const file = join(outDir, path, 'index.html');
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, pageHtml(template, pageId, lang, env));
    }
  }

  writeFileSync(join(outDir, 'robots.txt'), robotsTxt(env));
  if (env.indexing) {
    writeFileSync(join(outDir, 'sitemap.xml'), sitemapXml(env));
  }
}
