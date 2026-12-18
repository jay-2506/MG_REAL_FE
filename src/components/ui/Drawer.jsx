import { useEffect } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export default function Drawer({ isOpen, onClose, title, position = 'right', children }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const isBottom = position === 'bottom';

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label={title || 'Drawer'}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-navy-950/70"
          />
          <motion.div
            initial={isBottom ? { y: '100%' } : { x: '100%' }}
            animate={isBottom ? { y: 0 } : { x: 0 }}
            exit={isBottom ? { y: '100%' } : { x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className={
              isBottom
                ? 'fixed inset-x-0 bottom-0 z-10 max-h-[85vh] overflow-y-auto rounded-t-md border-t border-ivory-200 bg-white p-6 shadow-elevated'
                : 'fixed inset-y-0 right-0 z-10 w-full max-w-sm overflow-y-auto border-l border-ivory-200 bg-white p-6 shadow-elevated'
            }
          >
            <div className="mb-5 flex items-center justify-between border-b border-ivory-200 pb-4">
              <h3 className="font-display text-h5 font-semibold text-navy-900">{title}</h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close drawer"
                className="rounded-sm p-1.5 text-charcoal-600 hover:bg-ivory-100 hover:text-navy-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
