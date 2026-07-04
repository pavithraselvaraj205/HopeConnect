import api from './api';

export const getCategories = () => api.get('/public/categories');

export const createRequest = (data) => api.post('/requests', data);

export const updateRequest = (id, data) => api.put(`/requests/${id}`, data);

export const deleteRequest = (id) => api.delete(`/requests/${id}`);

export const uploadDocument = (requestId, docType, file) => {
  const formData = new FormData();
  formData.append('docType', docType);
  formData.append('file', file);
  return api.post(`/requests/${requestId}/documents`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

export const getMyRequests = () => api.get('/requests/my');

export const browseRequests = (params) => {
  const query = new URLSearchParams();
  if (params) {
    Object.keys(params).forEach(key => {
      if (params[key] !== undefined && params[key] !== null && params[key] !== '') {
        query.append(key, params[key]);
      }
    });
  }
  return api.get(`/public/requests?${query.toString()}`);
};

export const getRequestDetail = (id) => api.get(`/public/requests/${id}`);

export const verifyRequest = (requestId, verificationStatus, requestStatus) => {
  const query = new URLSearchParams();
  if (verificationStatus) query.append('verificationStatus', verificationStatus);
  if (requestStatus) query.append('requestStatus', requestStatus);
  return api.post(`/admin/requests/${requestId}/verify?${query.toString()}`);
};

export const createCategory = (data) => api.post('/admin/categories', data);

export const deleteCategory = (id) => api.delete(`/admin/categories/${id}`);

export const getAdminStats = () => api.get('/admin/stats');
