// Relative imports on purpose: this module is also loaded by vite.config at build time, where the @/ alias is unavailable.
import { routes, supportedLanguages } from '../config/routes';
import { getSeoMeta, indexablePages } from '../config/seo';
import { company } from '../config/company';
import type { LanguageCode, PageId } from '../types/routes';

export interface SeoEnv {
  siteUrl: string;
  indexing: boolean;
}

export interface HeadData {
  lang: LanguageCode;
  title: string;
  description: string;
  canonical: string | null;
  alternates: { hrefLang: string; href: string }[];
  robots: string | null;
  ogType: string;
  ogLocale: string;
  ogImage: string;
  jsonLd: object[];
}

/** Branded 1200×630 share image per language (public/images/og-<lang>.jpg). */
export function ogImageFor(lang: LanguageCode, siteUrl: string): string {
  return `${siteUrl}/images/og-${lang}.jpg`;
}

const X_DEFAULT_LANG: LanguageCode = 'en';
const SERVICE_PAGES: PageId[] = [
  'residentEngineering',
  'qualityControl',
  'productionOutsourcing',
  'sortingInspection',
  'rework',
  'productionSupport',
];
const OG_LOCALES: Record<LanguageCode, string> = { pl: 'pl_PL', de: 'de_DE', en: 'en_GB' };

export function resolveSeoEnv(rawUrl: string | undefined, rawIndexing: string | undefined): SeoEnv {
  const candidate = (rawUrl ?? '').trim().replace(/\/+$/, '');
  const siteUrl = /^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/i.test(candidate) ? candidate : '';
  return { siteUrl, indexing: rawIndexing === 'true' && siteUrl !== '' };
}

export function pathFor(pageId: PageId, lang: LanguageCode): string | null {
  return routes.find((r) => r.id === pageId)?.paths[lang] ?? null;
}

function organization(siteUrl: string) {
  const org: Record<string, unknown> = {
    '@type': 'ProfessionalService',
    '@id': `${siteUrl}/#organization`,
    name: company.name,
    legalName: company.legalName,
    url: siteUrl,
    logo: `${siteUrl}/brand/pimaron.png`,
    image: ogImageFor('pl', siteUrl),
    email: company.email,
    areaServed: ['PL', 'DE', 'AT', 'BE', 'EU'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${company.address.street} ${company.address.streetNumber}`,
      postalCode: company.address.postalCode,
      addressLocality: company.address.city,
      addressCountry: company.address.country,
    },
  };
  if (company.phone) org.telephone = company.phone;
  if (company.linkedinUrl) org.sameAs = [company.linkedinUrl];
  return org;
}

function breadcrumbTrail(pageId: PageId): PageId[] {
  const trail: PageId[] = [];
  let current: PageId | undefined = pageId;
  while (current && current !== 'home') {
    trail.unshift(current);
    current = getSeoMeta(current).parent;
  }
  return ['home', ...trail];
}

function buildJsonLd(pageId: PageId, lang: LanguageCode, siteUrl: string, description: string): object[] {
  const graph: object[] = [];
  const url = `${siteUrl}${pathFor(pageId, lang)}`;

  if (pageId === 'home') {
    graph.push(organization(siteUrl), {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      name: company.name,
      url: siteUrl,
      inLanguage: supportedLanguages,
      publisher: { '@id': `${siteUrl}/#organization` },
    });
  }

  if (SERVICE_PAGES.includes(pageId)) {
    graph.push({
      '@type': 'Service',
      name: getSeoMeta(pageId).name[lang],
      description,
      url,
      serviceType: getSeoMeta(pageId).name[lang],
      provider: { '@type': 'ProfessionalService', name: company.name, url: siteUrl },
      areaServed: ['PL', 'DE', 'AT', 'BE', 'EU'],
      inLanguage: lang,
    });
  }

  if (pageId !== 'home') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbTrail(pageId).map((id, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: getSeoMeta(id).name[lang],
        item: `${siteUrl}${pathFor(id, lang)}`,
      })),
    });
  }

  return graph.length ? [{ '@context': 'https://schema.org', '@graph': graph }] : [];
}

export function buildHead(
  pageId: PageId,
  lang: LanguageCode,
  env: SeoEnv,
  options: { forceNoindex?: boolean } = {},
): HeadData {
  const meta = getSeoMeta(pageId);
  const title = meta.title[lang];
  const description = meta.description[lang];
  const indexable = env.indexing && !meta.noindex && !options.forceNoindex && indexablePages.includes(pageId);
  const path = pathFor(pageId, lang);
  const canSign = indexable && env.siteUrl !== '' && path !== null;

  return {
    lang,
    title,
    description,
    canonical: canSign ? `${env.siteUrl}${path}` : null,
    alternates: canSign
      ? [
          ...supportedLanguages.map((l) => ({ hrefLang: l, href: `${env.siteUrl}${pathFor(pageId, l)}` })),
          { hrefLang: 'x-default', href: `${env.siteUrl}${pathFor(pageId, X_DEFAULT_LANG)}` },
        ]
      : [],
    robots: indexable ? null : 'noindex, nofollow',
    ogType: meta.type ?? 'website',
    ogLocale: OG_LOCALES[lang],
    ogImage: ogImageFor(lang, env.siteUrl),
    jsonLd: canSign ? buildJsonLd(pageId, lang, env.siteUrl, description) : [],
  };
}

function esc(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function headToHtml(head: HeadData): string {
  const rh = 'data-rh="true"';
  const tags = [
    `<meta ${rh} name="description" content="${esc(head.description)}" />`,
    head.robots ? `<meta ${rh} name="robots" content="${head.robots}" />` : '',
    head.canonical ? `<link ${rh} rel="canonical" href="${esc(head.canonical)}" />` : '',
    ...head.alternates.map((a) => `<link ${rh} rel="alternate" hreflang="${a.hrefLang}" href="${esc(a.href)}" />`),
    `<meta ${rh} property="og:title" content="${esc(head.title)}" />`,
    `<meta ${rh} property="og:description" content="${esc(head.description)}" />`,
    `<meta ${rh} property="og:type" content="${head.ogType}" />`,
    `<meta ${rh} property="og:locale" content="${head.ogLocale}" />`,
    `<meta ${rh} property="og:site_name" content="${company.name}" />`,
    `<meta ${rh} property="og:image" content="${esc(head.ogImage)}" />`,
    `<meta ${rh} property="og:image:width" content="1200" />`,
    `<meta ${rh} property="og:image:height" content="630" />`,
    head.canonical ? `<meta ${rh} property="og:url" content="${esc(head.canonical)}" />` : '',
    `<meta ${rh} name="twitter:card" content="summary_large_image" />`,
    ...head.jsonLd.map((s) => `<script ${rh} type="application/ld+json">${JSON.stringify(s).replace(/</g, '\\u003c')}</script>`),
  ];
  return tags.filter(Boolean).join('\n    ');
}
