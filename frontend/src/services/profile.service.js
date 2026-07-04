import api from './api';

export const getProfile = () => api.get('/users/profile');

export const updateProfile = (data) => api.put('/users/profile', data);

export const uploadPhoto = (file) => {
  const formData = new FormData();
  formData.append('file', file);
  return api.post('/users/profile/photo', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

export const getAllUsers = () => api.get('/admin/users');

export const verifyUser = (userId, verified) => api.post(`/admin/users/${userId}/verify?verified=${verified}`);

export const setUserStatus = (userId, enabled) => api.post(`/admin/users/${userId}/status?enabled=${enabled}`);
