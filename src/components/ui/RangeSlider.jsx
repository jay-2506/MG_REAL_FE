
export default function RangeSlider({
  label,
  min = 0,
  max = 100000000,
  step = 500000,
  value = 0,
  onChange,
  formatValue,
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold uppercase tracking-[0.14em] text-navy-900">{label}</span>
        <span className="font-medium text-charcoal-700">
          {formatValue ? formatValue(value) : value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-sm bg-ivory-200 accent-navy-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
      />
    </div>
  );
}
