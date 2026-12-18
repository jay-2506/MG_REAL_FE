import { useId } from 'react';

export default function Toggle({ checked, onChange, label, description, disabled = false }) {
  const id = useId();
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="space-y-0.5">
        {label && (
          <label htmlFor={id} className="block text-sm font-medium text-navy-900 cursor-pointer">
            {label}
          </label>
        )}
        {description && <p className="text-xs text-charcoal-600">{description}</p>}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 disabled:cursor-not-allowed disabled:opacity-40 ${
          checked ? 'border-navy-900 bg-navy-900' : 'border-ivory-300 bg-ivory-100'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full transition-transform duration-300 ${
            checked ? 'translate-x-6 bg-gold-400' : 'translate-x-1 bg-navy-900/60'
          }`}
        />
      </button>
    </div>
  );
}
