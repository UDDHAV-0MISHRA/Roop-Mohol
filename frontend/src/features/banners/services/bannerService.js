import { axiosInstance } from '../../../services/api/axiosInstance';

export const bannerService = {
  getBanners: async () => {
    const response = await axiosInstance.get('/banners');
    return response.data.data;
  },

  // Admin
  getAllAdmin: async () => {
    const response = await axiosInstance.get('/admin/banners');
    return response.data.data;
  },

  createBanner: async (data) => {
    const response = await axiosInstance.post('/admin/banners', data);
    return response.data.data;
  },

  updateBanner: async (id, data) => {
    const response = await axiosInstance.put(`/admin/banners/${id}`, data);
    return response.data.data;
  },

  deleteBanner: async (id) => {
    await axiosInstance.delete(`/admin/banners/${id}`);
  },
};
