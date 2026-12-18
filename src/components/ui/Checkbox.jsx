import React, { useId } from 'react';
import { Check, AlertCircle } from 'lucide-react';

const Checkbox = React.forwardRef(function Checkbox(
  { label, error, className = '', id, ...props },
  ref
) {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className={className}>
      <label htmlFor={inputId} className="inline-flex cursor-pointer items-start gap-2.5 select-none">
        <span className="relative mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center">
          <input
            ref={ref}
            id={inputId}
            type="checkbox"
            className="peer h-4 w-4 cursor-pointer appearance-none rounded-[2px] border border-navy-900/40 bg-white checked:border-navy-900 checked:bg-navy-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 disabled:cursor-not-allowed disabled:bg-ivory-100"
            {...props}
          />
          <Check
            className="pointer-events-none absolute h-3 w-3 text-gold-400 opacity-0 peer-checked:opacity-100"
            strokeWidth={2.5}
            aria-hidden="true"
          />
        </span>
        {label && <span className="text-xs leading-relaxed text-charcoal-700">{label}</span>}
      </label>
      {error && (
        <p role="alert" className="mt-1 flex items-center gap-1.5 text-xs font-medium text-crimson-700">
          <AlertCircle className="h-3.5 w-3.5 shrink-0 text-crimson-700" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
});

export default Checkbox;
