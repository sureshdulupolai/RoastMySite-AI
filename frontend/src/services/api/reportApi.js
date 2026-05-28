// frontend/src/services/api/reportApi.js

import api from './axios';

export const reportApi = {
  /**
   * Fetch all past scan reports for the current authenticated user.
   */
  getHistory: async () => {
    const response = await api.get('/reports/history');
    return response.data;
  },

  /**
   * Fetch details of a specific domain scan.
   */
  getReportByUrl: async (url) => {
    // URL clean in case formatting is passed from views
    const cleanedUrl = url.toLowerCase().replace(/^(https?:\/\/)?(www\.)?/, '');
    const response = await api.get(`/reports/details?url=${encodeURIComponent(cleanedUrl)}`);
    return response.data;
  },

  /**
   * Trigger a live website analysis using the backend's Gemini AI engine.
   */
  analyzeUrl: async (url) => {
    const cleanedUrl = url.toLowerCase().replace(/^(https?:\/\/)?(www\.)?/, '');
    const response = await api.post('/reports/analyze', { url: cleanedUrl });
    return response.data;
  },

  /**
   * Delete a scan report.
   */
  deleteReport: async (id) => {
    const response = await api.delete(`/reports/${id}`);
    return response.data.success;
  }
};
