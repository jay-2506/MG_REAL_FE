import apiClient from './apiClient';

export async function fetchAdminDashboard() {
  const { data } = await apiClient.get('/admin/dashboard');
  return data.data;
}
