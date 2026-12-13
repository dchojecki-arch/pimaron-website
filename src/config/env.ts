import { resolveSeoEnv } from '@/lib/seoHead';

export const seoEnv = resolveSeoEnv(import.meta.env.VITE_SITE_URL, import.meta.env.VITE_ALLOW_INDEXING);

export const gaMeasurementId = /^G-[A-Z0-9]+$/.test(import.meta.env.VITE_GA_MEASUREMENT_ID ?? '')
  ? (import.meta.env.VITE_GA_MEASUREMENT_ID as string)
  : '';
