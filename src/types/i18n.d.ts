import type enCommon from '@/i18n/locales/en/common';
import type enNavigation from '@/i18n/locales/en/navigation';
import type enHome from '@/i18n/locales/en/home';
import type enServices from '@/i18n/locales/en/services';
import type enAbout from '@/i18n/locales/en/about';
import type enQuality from '@/i18n/locales/en/quality';
import type enCareers from '@/i18n/locales/en/careers';
import type enContact from '@/i18n/locales/en/contact';
import type enLegal from '@/i18n/locales/en/legal';
import type enIndustries from '@/i18n/locales/en/industries';
import type enPortal from '@/i18n/locales/en/portal';

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'common';
    resources: {
      common: typeof enCommon;
      navigation: typeof enNavigation;
      home: typeof enHome;
      services: typeof enServices;
      about: typeof enAbout;
      quality: typeof enQuality;
      careers: typeof enCareers;
      contact: typeof enContact;
      legal: typeof enLegal;
      industries: typeof enIndustries;
      portal: typeof enPortal;
    };
  }
}
