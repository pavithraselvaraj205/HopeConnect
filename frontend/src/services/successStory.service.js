import api from './api';

export const getStories = () => api.get('/public/stories');

export const createStory = (requestId, title, description, file) => {
  const formData = new FormData();
  formData.append('requestId', requestId);
  formData.append('title', title);
  formData.append('description', description);
  if (file) {
    formData.append('file', file);
  }
  return api.post('/admin/stories', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

export const deleteStory = (id) => api.delete(`/admin/stories/${id}`);
