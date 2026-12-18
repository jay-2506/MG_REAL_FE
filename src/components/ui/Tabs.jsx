
export default function Tabs({ tabs = [], activeKey, onChange, dark = false, className = '' }) {
  return (
    <div
      role="tablist"
      className={`inline-flex flex-wrap border-b ${
        dark ? 'border-ivory-50/20' : 'border-ivory-200'
      } ${className}`}
    >
      {tabs.map((tab) => {
        const isActive = tab.key === activeKey;
        return (
          <button
            key={tab.key}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onChange(tab.key)}
            className={`relative px-5 py-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] transition-colors duration-300 ${
              isActive
                ? dark
                  ? 'text-gold-400'
                  : 'text-navy-900'
                : dark
                  ? 'text-ivory-50/70 hover:text-ivory-50'
                  : 'text-charcoal-600 hover:text-navy-900'
            }`}
          >
            {tab.label}
            {isActive && (
              <span
                className={`absolute inset-x-0 -bottom-px h-0.5 ${
                  dark ? 'bg-gold-400' : 'bg-navy-900'
                }`}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
