import { AlertCircle } from 'lucide-react';
import Button from './Button';

export default function ErrorState({
  title = 'Unable to load this section',
  description = 'A temporary interruption occurred while retrieving this information. Please try again.',
  onRetry,
}) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center rounded-sm border border-crimson-200 bg-white px-6 py-14 text-center"
    >
      <AlertCircle className="mb-3 h-7 w-7 text-crimson-700" strokeWidth={1.5} aria-hidden="true" />
      <h3 className="font-display text-h4 font-medium text-crimson-800">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-charcoal-600">{description}</p>
      {onRetry && (
        <Button variant="primary" size="sm" onClick={onRetry} className="mt-6">
          Try Again
        </Button>
      )}
    </div>
  );
}
