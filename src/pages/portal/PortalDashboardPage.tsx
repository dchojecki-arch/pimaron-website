import { useTranslation } from 'react-i18next';

export default function PortalDashboardPage() {
  const { t } = useTranslation('portal');

  return (
    <div className="flex flex-col gap-6 p-6 sm:p-8 lg:p-12 max-w-4xl mx-auto">
      <h1 className="font-display font-bold text-heading text-ink">
        {t('portal:dashboard.title')}
      </h1>
      <p className="text-body-lg text-ink-500">
        {t('portal:dashboard.welcome')}
      </p>
    </div>
  );
}
