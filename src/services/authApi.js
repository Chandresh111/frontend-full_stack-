import apiClient from './apiClient';

export const registerRequest = (data) =>
  apiClient.post('/auth/register', data);

export const loginRequest = (data) =>
  apiClient.post('/auth/login', data);

export const meRequest = () =>
  apiClient.get('/auth/me');