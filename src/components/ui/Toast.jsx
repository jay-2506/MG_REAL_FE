import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

const ICONS = {
  success: CheckCircle2,
  info: Info,
  error: AlertCircle,
};

export default function ToastContainer() {
  const { toasts, dismissToast } = useToast();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-5 right-5 z-[60] flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const Icon = ICONS[toast.variant] || Info;
          const isError = toast.variant === 'error';
          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.25 }}
              className={`pointer-events-auto flex items-start gap-3 rounded-sm border bg-navy-900 p-4 text-ivory-50 shadow-elevated ${
                isError ? 'border-crimson-600/80' : 'border-gold-400/50'
              }`}
            >
              <Icon
                className={`mt-0.5 h-4 w-4 shrink-0 ${
                  isError ? 'text-crimson-400' : 'text-gold-400'
                }`}
                aria-hidden="true"
              />
              <div className="flex-1">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-ivory-50">
                  {toast.title}
                </p>
                {toast.description && (
                  <p className="mt-1 text-xs leading-relaxed text-ivory-50/80">
                    {toast.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="text-ivory-50/60 hover:text-ivory-50"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
