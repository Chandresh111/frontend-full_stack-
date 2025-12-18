import apiClient from './apiClient';

export const getTopics = () => apiClient.get('/topics');