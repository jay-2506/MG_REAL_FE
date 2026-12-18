import { Info } from 'lucide-react';
import { useLocale } from '@/context/LocaleContext';

export default function SampleDataNotice({ className = '' }) {
  const { t } = useLocale();
  return (
    <div
      role="note"
      className={`flex items-start gap-3 rounded-sm border border-gold-500/40 bg-ivory-100 px-4 py-3 text-xs leading-relaxed text-navy-900 ${className}`}
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-700" strokeWidth={1.6} aria-hidden="true" />
      <p>{t('sampleNotice.banner')}</p>
    </div>
  );
}
