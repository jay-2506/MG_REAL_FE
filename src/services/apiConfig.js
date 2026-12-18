const API_PREFIX = '/api/v1';
const DEFAULT_API = `http://localhost:5000${API_PREFIX}`;

/**
 * Normalise the configured API URL so these all work:
 *   https://api.example.com            -> https://api.example.com/api/v1
 *   https://api.example.com/           -> https://api.example.com/api/v1
 *   https://api.example.com/api/v1/    -> https://api.example.com/api/v1
 *   /api/v1                            -> /api/v1
 */
function normalizeApiBase(raw) {
  let value = String(raw || '').trim().replace(/\/+$/, '');
  if (!value) value = DEFAULT_API;
  if (!value.endsWith(API_PREFIX)) value = `${value}${API_PREFIX}`;
  return value;
}

const CONFIGURED_API = normalizeApiBase(import.meta.env.VITE_API_BASE_URL);

export const isLocalDesktop =
  typeof window === 'undefined' ||
  window.location.hostname === 'localhost' ||
  window.location.hostname === '127.0.0.1';

// A "localhost" API URL baked into a deployed build can never work: fall back to same-origin.
export const API_BASE_URL =
  !isLocalDesktop && CONFIGURED_API.includes('localhost') ? API_PREFIX : CONFIGURED_API;

export function getApiOrigin() {
  try {
    return new URL(API_BASE_URL, typeof window !== 'undefined' ? window.location.origin : undefined)
      .origin;
  } catch {
    return 'http://localhost:5000';
  }
}
