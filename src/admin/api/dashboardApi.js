// src/admin/api/dashboardApi.js
import axios from '../../api/axios';

export const dashboardApi = {
  getStats: async () => {
    try {
      const res = await axios.get('/dashboard/stats');
      return res.data;
    } catch (err) {
      throw err;
    }
  },
  
  getRecentActivity: async () => {
    try {
      const res = await axios.get('/dashboard/activity');
      return res.data;
    } catch (err) {
      throw err;
    }
  }
};