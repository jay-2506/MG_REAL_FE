import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Accordion({ items = [], defaultOpenId = null }) {
  const [openId, setOpenId] = useState(defaultOpenId);

  return (
    <div className="divide-y divide-ivory-200 border-y border-ivory-200">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="py-4">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full items-center justify-between gap-4 text-left font-display text-h5 font-medium text-navy-900 transition-colors hover:text-gold-700"
            >
              <span>{item.title}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-gold-700 transition-transform duration-300 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="mt-3 max-w-prose text-sm leading-relaxed text-charcoal-700">
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
