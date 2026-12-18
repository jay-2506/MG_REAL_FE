
/**
 * Architectural MG REALTY Brand Logo
 * Supports:
 * - variant: 'full' | 'monogram'
 * - tone: 'dark' (navy text/lines on light background) | 'light' (ivory/gold on dark background)
 */
export default function BrandLogo({
  variant = 'full',
  tone = 'dark',
  size = 'md',
  className = '',
  showSubline = true,
}) {
  const isLight = tone === 'light';
  const primaryStroke = isLight ? '#F8F7F4' : '#101C30';
  const accentStroke = '#D8BD83';
  const wordmarkColor = isLight ? 'text-ivory-50' : 'text-navy-900';
  const sublineColor = isLight ? 'text-gold-400' : 'text-gold-700';

  const dimensions = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-12 w-12',
  }[size] || 'h-10 w-10';

  const MonogramSvg = (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={`${dimensions} shrink-0`}
      aria-hidden="true"
    >
      <rect
        x="1.75"
        y="1.75"
        width="44.5"
        height="44.5"
        stroke={accentStroke}
        strokeWidth="1.5"
        strokeOpacity={isLight ? '0.85' : '0.95'}
      />
      <path
        d="M10 34V14L20 24L30 14V19"
        stroke={primaryStroke}
        strokeWidth="2.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M38 16H26V34H38V26H31"
        stroke={isLight ? accentStroke : primaryStroke}
        strokeWidth="2.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <line
        x1="10"
        y1="38.5"
        x2="38"
        y2="38.5"
        stroke={accentStroke}
        strokeWidth="1.4"
      />
    </svg>
  );

  if (variant === 'monogram') {
    return (
      <span className={`inline-flex items-center ${className}`} aria-label="MG REALTY">
        {MonogramSvg}
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-3.5 select-none ${className}`}>
      {MonogramSvg}
      <span className="flex flex-col leading-none">
        <span
          className={`font-brand text-lg sm:text-xl font-semibold tracking-[0.24em] ${wordmarkColor}`}
        >
          MG REALTY
        </span>
        {showSubline && (
          <span
            className={`mt-1 font-sans text-[10px] font-semibold uppercase tracking-[0.26em] ${sublineColor}`}
          >
            Gandhinagar
          </span>
        )}
      </span>
    </span>
  );
}
