import { Compass } from 'lucide-react';
import Button from './Button';

export default function EmptyState({
  title = 'No properties match your criteria',
  description = 'Try broadening your locality, budget, or configuration preferences, or speak directly with an advisor.',
  actionLabel,
  onAction,
  icon: Icon = Compass,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-sm border border-ivory-200 bg-white px-6 py-16 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/40 bg-ivory-50 text-navy-900">
        <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
      </div>
      <h3 className="font-display text-h4 font-medium text-navy-900">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-charcoal-600">{description}</p>
      {actionLabel && onAction && (
        <Button variant="secondary" size="sm" onClick={onAction} className="mt-6">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
