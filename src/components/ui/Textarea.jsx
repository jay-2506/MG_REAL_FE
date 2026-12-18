import React, { useId } from 'react';
import { AlertCircle } from 'lucide-react';

const Textarea = React.forwardRef(function Textarea(
  { label, error, helperText, required = false, rows = 4, className = '', id, ...props },
  ref
) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.14em] text-navy-900"
        >
          {label}
          {required && <span className="ml-1 text-gold-700">*</span>}
        </label>
      )}
      <textarea
        ref={ref}
        id={inputId}
        rows={rows}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`w-full rounded-sm border bg-white px-3.5 py-2.5 font-sans text-base sm:text-sm text-charcoal-800 placeholder:text-charcoal-400 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-gold-400 disabled:cursor-not-allowed disabled:bg-ivory-100 ${
          error
            ? 'border-crimson-700 ring-1 ring-crimson-600/25'
            : 'border-ivory-200 hover:border-charcoal-400 focus:border-navy-900'
        } ${className}`}
        {...props}
      />
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-crimson-700">
          <AlertCircle className="h-3.5 w-3.5 shrink-0 text-crimson-700" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
      {!error && helperText && <p className="mt-1.5 text-xs text-charcoal-600">{helperText}</p>}
    </div>
  );
});

export default Textarea;
