import apiClient from './apiClient';

export async function login(credentials) {
  const { data } = await apiClient.post('/auth/login', credentials);
  return data.data.user;
}

export async function register(payload) {
  const { data } = await apiClient.post('/auth/register', payload);
  return data.data.user;
}

export async function fetchCurrentUser() {
  const { data } = await apiClient.get('/auth/me');
  return data.data.user;
}

export async function updateProfile(payload) {
  const { data } = await apiClient.patch('/auth/me', payload);
  return data.data.user;
}

export async function logoutRequest() {
  await apiClient.post('/auth/logout');
}

export async function adminLogin(credentials) {
  const { data } = await apiClient.post('/auth/admin/login', credentials);
  return data.data.user;
}

export async function fetchAdminUser() {
  const { data } = await apiClient.get('/auth/admin/me');
  return data.data.user;
}

export async function adminLogoutRequest() {
  await apiClient.post('/auth/admin/logout');
}
