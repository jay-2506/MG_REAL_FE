
const BADGE_VARIANTS = {
  ivory: 'bg-ivory-100 text-navy-900 border border-ivory-200',
  navy: 'bg-navy-900 text-ivory-50 border border-navy-900',
  'gold-outline': 'bg-white text-gold-700 border border-gold-500/70',
  'gold-dark': 'bg-navy-900 text-gold-400 border border-gold-400/50',
  sample: 'bg-ivory-100 text-charcoal-700 border border-charcoal-400/40',
};

export default function Badge({ children, variant = 'ivory', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-[2px] px-2.5 py-0.5 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] ${
        BADGE_VARIANTS[variant] || BADGE_VARIANTS.ivory
      } ${className}`}
    >
      {children}
    </span>
  );
}
