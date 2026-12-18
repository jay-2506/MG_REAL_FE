import { getApiOrigin, isLocalDesktop } from '@/services/apiConfig';

export { getApiOrigin };

export function resolveMediaUrl(url) {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('blob:')) {
    return url;
  }
  if (url.startsWith('/uploads/')) {
    return isLocalDesktop ? `${getApiOrigin()}${url}` : url;
  }
  return url;
}
