import { axiosInstance } from '../../../services/api/axiosInstance';

export const adminProductService = {
  getAllProducts: async (params) => {
    const response = await axiosInstance.get('/admin/products', {
      params,
    });
    return response.data.data;
  },

  createProduct: async (data) => {
    const response = await axiosInstance.post('/admin/products', data);
    return response.data.data;
  },

  updateProduct: async (id, data) => {
    const response = await axiosInstance.put(`/admin/products/${id}`, data);
    return response.data.data;
  },

  deleteProduct: async (id) => {
    await axiosInstance.delete(`/admin/products/${id}`);
  },

  toggleStatus: async (id, isActive) => {
    await axiosInstance.patch(`/admin/products/${id}/status`, { isActive });
  },

  uploadImage: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await axiosInstance.post(
      '/admin/upload',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response.data.data;
  },
};
