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

export const clientPortalAuthEnabled = import.meta.env.VITE_CLIENT_PORTAL_AUTH_ENABLED === 'true';

export type SiteConfig = typeof siteConfig;
