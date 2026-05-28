// frontend/src/services/api/compareApi.js

import api from './axios';
import { reportApi } from './reportApi';

export const compareApi = {
  /**
   * Compare two domain URLs.
   * Sends the battle request to the backend, then pulls the individual domain report
   * states from the database to present side-by-side in browser mockups.
   */
  compareWebsites: async (urlA, urlB) => {
    // 1. Perform live Gemini AI website battle comparison on backend
    const response = await api.post('/reports/compare', { urlA, urlB });
    const battleData = response.data;
    
    // 2. Fetch the individual details of the domain scans from the database
    const reportA = await reportApi.getReportByUrl(urlA);
    const reportB = await reportApi.getReportByUrl(urlB);

    // Calculate score difference
    const scoreDiff = Math.abs(battleData.scoreA - battleData.scoreB);

    // 3. Return matching contract format for the Compare view page
    return {
      siteA: reportA,
      siteB: reportB,
      scoreDifference: scoreDiff,
      winner: battleData.winner === 'Tie' ? 'Tie' : battleData.winner,
      commentary: battleData.verdict
    };
  }
};
