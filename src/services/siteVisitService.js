import apiClient from './apiClient';

export async function submitSiteVisit(payload) {
  const { data } = await apiClient.post('/site-visits', payload);
  return data.data.visit;
}

export async function fetchSiteVisits() {
  const { data } = await apiClient.get('/site-visits');
  return data.data?.visits || [];
}

export async function fetchAdminSiteVisits() {
  const { data } = await apiClient.get('/admin/visits');
  return data.data?.visits || [];
}

export async function updateAdminSiteVisitStatus(id, payload) {
  const { data } = await apiClient.patch(`/admin/visits/${encodeURIComponent(id)}`, payload);
  return data.data.visit;
}
