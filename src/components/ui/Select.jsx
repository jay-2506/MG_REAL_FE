import React, { useId } from 'react';
import { ChevronDown, AlertCircle } from 'lucide-react';

const Select = React.forwardRef(function Select(
  { label, options = [], placeholder, error, required = false, className = '', id, ...props },
  ref
) {
  const generatedId = useId();
  const selectId = id || generatedId;
  const errorId = `${selectId}-error`;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={selectId}
          className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[0.14em] text-navy-900"
        >
          {label}
          {required && <span className="ml-1 text-gold-700">*</span>}
        </label>
      )}
      <div className="relative">
        <select
          ref={ref}
          id={selectId}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`min-h-[44px] w-full appearance-none rounded-sm border bg-white px-3.5 py-2.5 pr-10 font-sans text-base sm:text-sm text-charcoal-800 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-gold-400 disabled:cursor-not-allowed disabled:bg-ivory-100 ${
            error
              ? 'border-crimson-700 ring-1 ring-crimson-600/25'
              : 'border-ivory-200 hover:border-charcoal-400 focus:border-navy-900'
          } ${className}`}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-500"
          aria-hidden="true"
        />
      </div>
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-crimson-700">
          <AlertCircle className="h-3.5 w-3.5 shrink-0 text-crimson-700" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
});

export default Select;
