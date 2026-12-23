import { ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function SecurityNotice() {
  const { t } = useTranslation('portal');
  return (
    <div className="pg-inset flex items-start gap-3 rounded-2xl p-4">
      <ShieldCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-[hsl(var(--p-accent))]" aria-hidden="true" />
      <p className="portal-muted text-[0.8125rem] leading-relaxed">{t('login.infoNote')}</p>
    </div>
  );
}
