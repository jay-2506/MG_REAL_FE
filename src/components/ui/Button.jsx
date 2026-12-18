import React from 'react';
import { Loader2 } from 'lucide-react';

const VARIANTS = {
  primary:
    'bg-navy-900 text-ivory-50 border border-navy-900 hover:bg-navy-800 active:bg-navy-700 disabled:bg-navy-900/40 disabled:border-transparent',
  secondary:
    'bg-transparent text-navy-900 border border-navy-900/30 hover:border-navy-900 hover:bg-navy-900/5 active:bg-navy-900/10 disabled:text-charcoal-400 disabled:border-ivory-200',
  'outline-light':
    'bg-transparent text-ivory-50 border border-gold-400/70 hover:bg-gold-400 hover:text-navy-900 active:bg-gold-500 disabled:opacity-40',
  'gold-solid':
    'bg-gold-400 text-navy-900 border border-gold-400 hover:bg-gold-300 active:bg-gold-500 disabled:opacity-40',
  'gold-link':
    'bg-transparent text-gold-700 border-b border-gold-500/60 rounded-none px-0 py-1 hover:text-navy-900 hover:border-navy-900 disabled:text-charcoal-400',
  ghost:
    'bg-transparent text-charcoal-800 hover:bg-ivory-100 active:bg-ivory-200 disabled:text-charcoal-400',
};

const SIZES = {
  sm: 'px-4 py-2 text-xs tracking-[0.12em]',
  md: 'px-6 py-3 text-xs tracking-[0.14em]',
  lg: 'px-8 py-4 text-sm tracking-[0.14em]',
};

const Button = React.forwardRef(function Button(
  {
    children,
    variant = 'primary',
    size = 'md',
    type = 'button',
    isLoading = false,
    disabled = false,
    className = '',
    ...props
  },
  ref
) {
  const isLinkVariant = variant === 'gold-link';
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || isLoading}
      className={`inline-flex items-center justify-center gap-2 font-sans font-semibold uppercase transition-all duration-300 ease-luxury rounded-sm cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 ${
        VARIANTS[variant] || VARIANTS.primary
      } ${isLinkVariant ? 'text-xs tracking-[0.16em]' : SIZES[size] || SIZES.md} ${className}`}
      {...props}
    >
      {isLoading && <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
});

export default Button;
