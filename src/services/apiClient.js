import axios from 'axios';
import { API_BASE_URL } from './apiConfig';

const UNSAFE_METHODS = ['post', 'put', 'patch', 'delete'];

function getCookieValue(name) {
  if (typeof document === 'undefined') return '';
  const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`));
  return match ? decodeURIComponent(match[2]) : '';
}

// When the API lives on another domain the mg_csrf cookie is not readable from here,
// so the server also sends the token in an X-CSRF-Token response header; keep it in memory.
let csrfTokenCache = '';
let csrfFetchPromise = null;

function rememberCsrfToken(headers) {
  const token = headers?.['x-csrf-token'];
  if (token) csrfTokenCache = token;
}

async function getCsrfToken() {
  const fromCookie = getCookieValue('mg_csrf');
  if (fromCookie) return fromCookie;
  if (csrfTokenCache) return csrfTokenCache;

  if (!csrfFetchPromise) {
    csrfFetchPromise = axios
      .get(`${API_BASE_URL}/auth/csrf`, { withCredentials: true })
      .then((res) => {
        rememberCsrfToken(res.headers);
        if (!csrfTokenCache && res.data?.data?.csrfToken) csrfTokenCache = res.data.data.csrfToken;
        return csrfTokenCache;
      })
      .catch(() => '')
      .finally(() => {
        csrfFetchPromise = null;
      });
  }
  return csrfFetchPromise;
}

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(async (config) => {
  const method = (config.method || 'get').toLowerCase();
  if (UNSAFE_METHODS.includes(method)) {
    const csrfToken = await getCsrfToken();
    if (csrfToken) {
      config.headers['X-CSRF-Token'] = csrfToken;
    }
  }
  return config;
});

let isRefreshing = false;
let failedQueue = [];

function processQueue(error) {
  failedQueue.forEach((prom) => {
    if (error) prom.reject(error);
    else prom.resolve();
  });
  failedQueue = [];
}

apiClient.interceptors.response.use(
  (response) => {
    rememberCsrfToken(response.headers);
    return response;
  },
  async (error) => {
    rememberCsrfToken(error.response?.headers);
    const originalRequest = error.config;

    // Stale CSRF token (e.g. server issued a new one): refresh it once and retry.
    if (
      error.response?.status === 403 &&
      error.response?.data?.code === 'CSRF_INVALID' &&
      !originalRequest._csrfRetry
    ) {
      originalRequest._csrfRetry = true;
      csrfTokenCache = '';
      return apiClient(originalRequest);
    }

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url?.includes('/auth/refresh') &&
      !originalRequest.url?.includes('/auth/admin/refresh') &&
      !originalRequest.url?.includes('/auth/login') &&
      !originalRequest.url?.includes('/auth/admin/login')
    ) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(() => apiClient(originalRequest));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      const isAdminEndpoint =
        originalRequest.url?.startsWith('/admin') ||
        originalRequest.url?.startsWith('/auth/admin') ||
        originalRequest.url?.startsWith('/properties/admin') ||
        (originalRequest.url?.startsWith('/properties') &&
          ['post', 'put', 'patch', 'delete'].includes((originalRequest.method || '').toLowerCase()));

      const refreshPath = isAdminEndpoint ? '/auth/admin/refresh' : '/auth/refresh';

      try {
        const csrfToken = await getCsrfToken();
        const refreshRes = await axios.post(
          `${API_BASE_URL}${refreshPath}`,
          {},
          {
            withCredentials: true,
            headers: csrfToken ? { 'X-CSRF-Token': csrfToken } : {},
          }
        );
        rememberCsrfToken(refreshRes.headers);
        processQueue(null);
        return apiClient(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError);
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;
