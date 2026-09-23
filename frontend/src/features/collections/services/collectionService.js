import { axiosInstance } from '../../../services/api/axiosInstance';

export const collectionService = {
  getCollections: async () => {
    const response = await axiosInstance.get('/collections');
    return response.data.data;
  },

  getCollectionBySlug: async (slug) => {
    const response = await axiosInstance.get(`/collections/slug/${slug}`);
    return response.data.data;
  },

  // Admin
  getAllAdmin: async () => {
    const response = await axiosInstance.get('/admin/collections');
    return response.data.data;
  },

  createCollection: async (data) => {
    const response = await axiosInstance.post('/admin/collections', data);
    return response.data.data;
  },

  updateCollection: async (id, data) => {
    const response = await axiosInstance.put(`/admin/collections/${id}`, data);
    return response.data.data;
  },

  deleteCollection: async (id) => {
    await axiosInstance.delete(`/admin/collections/${id}`);
  },
};
