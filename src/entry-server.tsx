/**
 * Build-time prerender entry (not shipped to the browser).
 * scripts/seoStaticPages.ts loads it after the client build and writes the rendered
 * markup of every public page into its static HTML file, so search engines and
 * AI crawlers get the full content without running JavaScript. The browser then
 * hydrates that markup instead of rendering from an empty <div id="root">.
 */
import { PassThrough } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';

import { AppShell } from './App';
import { initI18n, switchLanguage } from './i18n';
import type { LanguageCode } from './types/routes';

let ready: Promise<void> | null = null;

export async function render(url: string, lang: LanguageCode): Promise<string> {
  ready ??= initI18n(lang);
  await ready;
  await switchLanguage(lang);

  return new Promise((resolve, reject) => {
    let html = '';
    const sink = new PassThrough();
    sink.on('data', (chunk) => (html += chunk.toString()));
    sink.on('end', () => resolve(html));

    const stream = renderToPipeableStream(
      <AppShell router={(children) => <StaticRouter location={url}>{children}</StaticRouter>} helmetContext={{}} />,
      {
        // Wait for lazy page chunks so the markup holds the page, not the loading spinner.
        onAllReady() {
          stream.pipe(sink);
        },
        onShellError: reject,
        onError(error) {
          reject(error);
        },
      },
    );
    setTimeout(() => stream.abort(new Error(`prerender timeout: ${url}`)), 15000);
  });
}
