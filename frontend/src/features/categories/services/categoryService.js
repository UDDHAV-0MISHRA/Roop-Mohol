import { axiosInstance } from '../../../services/api/axiosInstance';

export const categoryService = {
  getCategories: async () => {
    const response = await axiosInstance.get('/categories');
    return response.data.data;
  },

  getCategoryTree: async () => {
    const response = await axiosInstance.get('/categories/tree');
    return response.data.data;
  },

  getCategoryBySlug: async (slug) => {
    const response = await axiosInstance.get(`/categories/slug/${slug}`);
    return response.data.data;
  },

  // Admin
  getAllAdmin: async () => {
    const response = await axiosInstance.get('/admin/categories');
    return response.data.data;
  },

  createCategory: async (data) => {
    const response = await axiosInstance.post('/admin/categories', data);
    return response.data.data;
  },

  updateCategory: async (id, data) => {
    const response = await axiosInstance.put(`/admin/categories/${id}`, data);
    return response.data.data;
  },

  deleteCategory: async (id) => {
    await axiosInstance.delete(`/admin/categories/${id}`);
  },
};
