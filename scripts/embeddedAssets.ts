import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import type { Plugin } from 'vite';

/**
 * Binary files (photos, logo) are also kept as base64 text in /embedded-assets,
 * because some editors (e.g. Bolt's GitHub import) drop binary files.
 * At build time any file missing or empty in /public is restored from its .b64 copy,
 * so the site always ships with its images. In dev the same files are served on the fly.
 */
const MIME: Record<string, string> = {
  webp: 'image/webp',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  svg: 'image/svg+xml',
};

function listB64(dir: string): string[] {
  if (!existsSync(dir)) return [];
  const out: string[] = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...listB64(full));
    else if (name.endsWith('.b64')) out.push(full);
  }
  return out;
}

export function embeddedAssets(): Plugin {
  let root = process.cwd();
  let publicDir = resolve(root, 'public');
  const srcDir = () => resolve(root, 'embedded-assets');

  const missing = () =>
    listB64(srcDir())
      .map((file) => {
        const path = relative(srcDir(), file).slice(0, -4).split(sep).join('/');
        return { path, file };
      })
      .filter(({ path }) => {
        const real = join(publicDir, path);
        return !existsSync(real) || statSync(real).size === 0;
      });

  return {
    name: 'pimaron-embedded-assets',
    configResolved(config) {
      root = config.root;
      publicDir = config.publicDir || resolve(root, 'public');
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = decodeURIComponent((req.url || '').split('?')[0]).replace(/^\//, '');
        const hit = missing().find((m) => m.path === url);
        if (!hit) return next();
        const ext = url.split('.').pop()?.toLowerCase() ?? '';
        res.setHeader('Content-Type', MIME[ext] ?? 'application/octet-stream');
        res.end(Buffer.from(readFileSync(hit.file, 'utf8').trim(), 'base64'));
      });
    },
    generateBundle() {
      for (const { path, file } of missing()) {
        this.emitFile({
          type: 'asset',
          fileName: path,
          source: Buffer.from(readFileSync(file, 'utf8').trim(), 'base64'),
        });
      }
    },
  };
}
