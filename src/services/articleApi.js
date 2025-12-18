// client/src/services/articleApi.js
import apiClient from './apiClient';

export const getArticles = (params) =>
  apiClient.get('/articles', { params });

export const getArticle = (id) =>
  apiClient.get(`/articles/${id}`);