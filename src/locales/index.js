import en from './en.json';

/**
 * Externalised UI string dictionary.
 * Structured for seamless addition of Gujarati ('gu') and Hindi ('hi') bundles.
 */
export const LOCALES = {
  en,
};

export function getNestedTranslation(obj, keyPath, fallback = '') {
  if (!keyPath) return fallback;
  const parts = keyPath.split('.');
  let current = obj;
  for (const part of parts) {
    if (current && Object.prototype.hasOwnProperty.call(current, part)) {
      current = current[part];
    } else {
      return fallback || keyPath;
    }
  }
  return typeof current === 'string' ? current : fallback || keyPath;
}
