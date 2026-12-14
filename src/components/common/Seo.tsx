import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

import { getLanguageFromPath } from '@/config/routes';
import { seoEnv } from '@/config/env';
import { buildHead } from '@/lib/seoHead';
import type { PageId } from '@/types/routes';

interface SeoProps {
  pageId: PageId;
  forceNoindex?: boolean;
}

export default function Seo({ pageId, forceNoindex }: SeoProps) {
  const { pathname } = useLocation();
  const head = buildHead(pageId, getLanguageFromPath(pathname), seoEnv, { forceNoindex });

  return (
    <Helmet>
      <html lang={head.lang} />
      <title>{head.title}</title>
      <meta name="description" content={head.description} />
      {head.robots && <meta name="robots" content={head.robots} />}
      {head.canonical && <link rel="canonical" href={head.canonical} />}
      {head.alternates.map((alt) => (
        <link key={alt.hrefLang} rel="alternate" hrefLang={alt.hrefLang} href={alt.href} />
      ))}

      <meta property="og:title" content={head.title} />
      <meta property="og:description" content={head.description} />
      <meta property="og:type" content={head.ogType} />
      <meta property="og:locale" content={head.ogLocale} />
      <meta property="og:site_name" content="PIMARON" />
      <meta property="og:image" content={head.ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      {head.canonical && <meta property="og:url" content={head.canonical} />}
      <meta name="twitter:card" content="summary_large_image" />

      {head.jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
