import { axiosInstance } from '../../../services/api/axiosInstance';

export const dashboardService = {
  getStats: async () => {
    const response = await axiosInstance.get('/admin/dashboard/stats');
    return response.data.data;
  },
};
