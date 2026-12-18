/**
 * Format Indian Rupee values cleanly in Lakh / Crore or full Indian numbering.
 */
export function formatIndianPrice(amount, { compact = true, suffix = '' } = {}) {
  if (amount === null || amount === undefined || Number.isNaN(Number(amount))) {
    return 'Price on Request';
  }
  const num = Number(amount);
  if (num <= 0) return 'Price on Request';

  if (compact) {
    if (num >= 10000000) {
      const crores = num / 10000000;
      const formatted = Number.isInteger(crores) ? crores.toString() : crores.toFixed(2).replace(/\.?0+$/, '');
      return `₹ ${formatted} Crore${suffix ? ` ${suffix}` : ''}`;
    }
    if (num >= 100000) {
      const lakhs = num / 100000;
      const formatted = Number.isInteger(lakhs) ? lakhs.toString() : lakhs.toFixed(2).replace(/\.?0+$/, '');
      return `₹ ${formatted} Lakh${suffix ? ` ${suffix}` : ''}`;
    }
  }

  return `₹ ${num.toLocaleString('en-IN')}${suffix ? ` ${suffix}` : ''}`;
}

export function formatFullIndianCurrency(amount) {
  if (amount === null || amount === undefined || Number.isNaN(Number(amount)) || Number(amount) <= 0) {
    return 'Price on Request';
  }
  return `₹ ${Number(amount).toLocaleString('en-IN')}`;
}
