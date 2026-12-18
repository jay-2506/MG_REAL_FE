import apiClient from './apiClient';

export async function fetchPublicProperties(params = {}) {
  const cleanParams = {};
  Object.entries(params).forEach(([k, v]) => {
    if (v !== '' && v !== null && v !== undefined) cleanParams[k] = v;
  });
  const { data } = await apiClient.get('/properties', { params: cleanParams });
  return {
    properties: data.data?.properties || [],
    meta: data.meta || null,
  };
}

export async function fetchPublicPropertyBySlug(slug) {
  const { data } = await apiClient.get(`/properties/${encodeURIComponent(slug)}`);
  return data.data?.property || null;
}

export async function fetchAdminProperties(params = {}) {
  const { data } = await apiClient.get('/properties/admin/all', { params });
  return {
    properties: data.data?.properties || [],
    meta: data.meta || null,
  };
}

export async function fetchAdminPropertyById(id) {
  const { data } = await apiClient.get(`/properties/admin/item/${encodeURIComponent(id)}`);
  return data.data?.property || null;
}

export async function createProperty(payload) {
  const { data } = await apiClient.post('/properties', payload);
  return data.data.property;
}

export async function updateProperty(id, payload) {
  const { data } = await apiClient.put(`/properties/${encodeURIComponent(id)}`, payload);
  return data.data.property;
}

export async function updatePropertyStatus(id, payload) {
  const { data } = await apiClient.patch(`/properties/${encodeURIComponent(id)}/status`, payload);
  return data.data.property;
}

export async function archiveProperty(id) {
  await apiClient.delete(`/properties/${encodeURIComponent(id)}`);
}

export async function uploadOrLinkPropertyImages(id, { files = [], imageLinks = [], coverImageId, order }) {
  const formData = new FormData();
  files.forEach((file) => {
    formData.append('photos', file);
  });
  if (imageLinks.length > 0) {
    formData.append('imageLinks', JSON.stringify(imageLinks));
  }
  if (coverImageId) {
    formData.append('coverImageId', coverImageId);
  }
  if (Array.isArray(order) && order.length > 0) {
    formData.append('order', JSON.stringify(order));
  }

  const { data } = await apiClient.post(`/properties/${encodeURIComponent(id)}/images`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data.data.property;
}

export async function deletePropertyImage(propertyId, imageId) {
  const { data } = await apiClient.delete(
    `/properties/${encodeURIComponent(propertyId)}/images/${encodeURIComponent(imageId)}`
  );
  return data.data.property;
}
