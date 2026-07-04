import api from './api';

export const offerHelp = (requestId, data) => api.post(`/requests/${requestId}/offers`, data);

export const getMyOffers = () => api.get('/offers/my');

export const getOffersForRequest = (requestId) => api.get(`/requests/${requestId}/offers`);

export const updateOfferStatus = (offerId, status) => api.put(`/offers/${offerId}/status?status=${status}`);
