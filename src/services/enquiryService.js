import apiClient from './apiClient';

export async function submitEnquiry(payload) {
  const { data } = await apiClient.post('/enquiries', payload);
  return data.data.enquiry;
}

export async function fetchMyEnquiries() {
  const { data } = await apiClient.get('/enquiries');
  return data.data?.enquiries || [];
}

export async function fetchAdminEnquiries(params = {}) {
  const cleanParams = {};
  Object.entries(params).forEach(([k, v]) => {
    if (v !== '' && v !== null && v !== undefined) cleanParams[k] = v;
  });
  const { data } = await apiClient.get('/admin/leads', { params: cleanParams });
  return {
    enquiries: data.data?.enquiries || [],
    meta: data.meta || null,
  };
}

export async function fetchAdminEnquiryDetail(id) {
  const { data } = await apiClient.get(`/admin/leads/${encodeURIComponent(id)}`);
  return data.data;
}

export async function updateAdminEnquiryStatus(id, payload) {
  const { data } = await apiClient.patch(`/admin/leads/${encodeURIComponent(id)}/status`, payload);
  return data.data.enquiry;
}

export async function addAdminLeadNote(id, payload) {
  const { data } = await apiClient.post(`/admin/leads/${encodeURIComponent(id)}/notes`, payload);
  return data.data.activity;
}

export async function replyToAdminLead(id, payload) {
  const { data } = await apiClient.post(`/admin/leads/${encodeURIComponent(id)}/reply`, payload);
  return data;
}
