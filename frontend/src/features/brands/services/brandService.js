import { axiosInstance } from '../../../services/api/axiosInstance';

export const brandService = {
  getBrands: async () => {
    const response = await axiosInstance.get('/brands');
    return response.data.data;
  },

  getBrandBySlug: async (slug) => {
    const response = await axiosInstance.get(`/brands/slug/${slug}`);
    return response.data.data;
  },

  // Admin
  getAllAdmin: async () => {
    const response = await axiosInstance.get('/admin/brands');
    return response.data.data;
  },

  createBrand: async (data) => {
    const response = await axiosInstance.post('/admin/brands', data);
    return response.data.data;
  },

  updateBrand: async (id, data) => {
    const response = await axiosInstance.put(`/admin/brands/${id}`, data);
    return response.data.data;
  },

  deleteBrand: async (id) => {
    await axiosInstance.delete(`/admin/brands/${id}`);
  },
};
