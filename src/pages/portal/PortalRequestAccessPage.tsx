import { useTranslation } from 'react-i18next';

import PortalLogo from '@/components/portal/PortalLogo';
import RequestAccessForm from '@/components/portal/RequestAccessForm';
import LanguageSwitcher from '@/components/layout/LanguageSwitcher';

export default function PortalRequestAccessPage() {
  const { t } = useTranslation('portal');

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex items-center justify-between p-6 border-b border-sand-300">
        <PortalLogo variant="dark" />
        <LanguageSwitcher />
      </div>

      <div className="flex-1 flex items-center justify-center p-6 sm:p-8 lg:p-12">
        <div className="w-full max-w-lg flex flex-col gap-6">
          <div>
            <h1 className="font-display font-bold text-heading text-ink leading-tight">
              {t('portal:requestAccess.title')}
            </h1>
            <p className="mt-2 text-body text-ink-500 leading-relaxed">
              {t('portal:requestAccess.description')}
            </p>
          </div>

          <div className="bg-porcelain-100 border border-sand-300 rounded-lg p-6 sm:p-8">
            <RequestAccessForm />
          </div>
        </div>
      </div>
    </div>
  );
}
