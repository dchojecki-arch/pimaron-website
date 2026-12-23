import { useTranslation } from 'react-i18next';

import PortalLogo from '@/components/portal/PortalLogo';
import RequestAccessForm from '@/components/portal/RequestAccessForm';
import LanguageSwitcher from '@/components/layout/LanguageSwitcher';

export default function PortalRequestAccessPage() {
  const { t } = useTranslation('portal');

  return (
    <div className="flex flex-1 flex-col">
      <div className="flex items-center justify-between gap-4 px-5 py-5 sm:px-8 lg:px-12">
        <PortalLogo variant="dark" />
        <LanguageSwitcher compact />
      </div>

      <div className="flex-1 flex items-center justify-center p-6 sm:p-8 lg:p-12">
        <div className="w-full max-w-lg flex flex-col gap-6">
          <div>
            <h1 className="text-[length:var(--p-step-title)] font-extrabold leading-[1.08]">
              {t('requestAccess.title')}
            </h1>
            <p className="portal-muted mt-3 leading-relaxed">
              {t('requestAccess.description')}
            </p>
          </div>

          <div className="pg-strong portal-card p-6 sm:p-8">
            <RequestAccessForm />
          </div>
        </div>
      </div>
    </div>
  );
}
