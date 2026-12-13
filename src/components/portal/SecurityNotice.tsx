import { ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function SecurityNotice() {
  const { t } = useTranslation('portal');
  return (
    <div className="flex items-start gap-3 p-4 bg-sand-200/50 border border-sand-300 rounded-sm">
      <ShieldCheck className="w-5 h-5 text-steel flex-shrink-0 mt-0.5" aria-hidden="true" />
      <p className="text-caption text-ink-500 leading-relaxed">
        {t('portal:login.infoNote')}
      </p>
    </div>
  );
}
