import { company } from '@/config/company';
import { seoEnv } from '@/config/env';

export const siteConfig = {
  companyDisplayName: company.name,
  companyName: company.name,
  companyLegalName: company.legalName,
  legalName: 'PIMARON sp. z o.o. sp.k.',
  companyWebsite: seoEnv.siteUrl,
  domain: seoEnv.siteUrl,
  email: company.email,
  careersEmail: '',
  phone: company.phone,
  address: company.address,
  vatId: '',
  registrationNumber: '',
  court: '',
  linkedinUrl: company.linkedinUrl,
  clientPortalUrl: '',
  isoCertificate: {
    number: '',
    certificationBody: '',
    validUntil: '',
    pdfUrl: '',
  },
} as const;

/** Employee portal: Microsoft 365 (Entra ID) sign-in. Both values are public identifiers, not secrets. */
export const portalAuth = {
  tenantId: (import.meta.env.VITE_ENTRA_TENANT_ID ?? '').trim(),
  clientId: (import.meta.env.VITE_ENTRA_CLIENT_ID ?? '').trim(),
} as const;

export const portalAuthEnabled = portalAuth.tenantId !== '' && portalAuth.clientId !== '';

export type SiteConfig = typeof siteConfig;
