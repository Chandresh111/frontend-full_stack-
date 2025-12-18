// client/src/services/readingListApi.js
import apiClient from './apiClient';

export const getReadingList = () =>
  apiClient.get('/reading-list');

export const saveArticleToReadingList = (articleId, note = '') =>
  apiClient.post(`/reading-list/${articleId}`, { note });

export const removeArticleFromReadingList = (articleId) =>
  apiClient.delete(`/reading-list/${articleId}`);