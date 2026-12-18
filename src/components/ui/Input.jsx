import React, { useId, useState } from 'react';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';

const Input = React.forwardRef(function Input(
  { label, error, helperText, required = false, type = 'text', className = '', id, ...props },
  ref
) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;
  const [showPassword, setShowPassword] = useState(false);

  const isPasswordField = type === 'password';
  const resolvedType = isPasswordField ? (showPassword ? 'text' : 'password') : type;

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
      <div className="relative">
        <input
          ref={ref}
          id={inputId}
          type={resolvedType}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : helperText ? helperId : undefined}
          className={`min-h-[44px] w-full rounded-sm border bg-white px-3.5 py-2.5 font-sans text-base sm:text-sm text-charcoal-800 placeholder:text-charcoal-400 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-gold-400 disabled:cursor-not-allowed disabled:bg-ivory-100 disabled:text-charcoal-400 ${
            isPasswordField ? 'pr-11' : ''
          } ${
            error
              ? 'border-crimson-700 ring-1 ring-crimson-600/25'
              : 'border-ivory-200 hover:border-charcoal-400 focus:border-navy-900'
          } ${className}`}
          {...props}
        />
        {isPasswordField && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            aria-pressed={showPassword}
            className="absolute inset-y-0 right-0 flex min-w-[44px] items-center justify-center rounded-r-sm text-charcoal-500 transition-colors hover:text-navy-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            )}
          </button>
        )}
      </div>
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-crimson-700">
          <AlertCircle className="h-3.5 w-3.5 shrink-0 text-crimson-700" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
      {!error && helperText && (
        <p id={helperId} className="mt-1.5 text-xs text-charcoal-600">
          {helperText}
        </p>
      )}
    </div>
  );
});

export default Input;
