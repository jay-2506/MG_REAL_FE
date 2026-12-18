/**
 * Format property area in sq. ft. or Gujarat-standard sq. yd. (1 sq. yd. = 9 sq. ft.).
 */
export function formatArea(value, unit = 'sqft', { includeConversion = false } = {}) {
  if (!value || Number.isNaN(Number(value))) return '—';
  const num = Number(value);
  const formatted = num.toLocaleString('en-IN');

  if (unit === 'sqyd') {
    const sqft = Math.round(num * 9).toLocaleString('en-IN');
    return includeConversion ? `${formatted} sq. yd. (${sqft} sq. ft.)` : `${formatted} sq. yd.`;
  }

  if (includeConversion) {
    const sqyd = Math.round(num / 9).toLocaleString('en-IN');
    return `${formatted} sq. ft. (${sqyd} sq. yd.)`;
  }

  return `${formatted} sq. ft.`;
}
