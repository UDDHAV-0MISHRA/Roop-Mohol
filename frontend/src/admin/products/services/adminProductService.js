import { axiosInstance } from '../../../services/api/axiosInstance';
import { APP_CONFIG } from '../../../app/config';

const resolveUploadedFileUrl = (fileUrl) => {
  if (!fileUrl || typeof fileUrl !== 'string') return fileUrl;
  if (fileUrl.startsWith('http://') || fileUrl.startsWith('https://')) return fileUrl;

  if (APP_CONFIG.IMAGE_BASE_URL) {
    return `${APP_CONFIG.IMAGE_BASE_URL.replace(/\/$/, '')}${fileUrl}`;
  }

  if (APP_CONFIG.API_BASE_URL && APP_CONFIG.API_BASE_URL.startsWith('http')) {
    try {
      const origin = new URL(APP_CONFIG.API_BASE_URL).origin;
      return `${origin}${fileUrl}`;
    } catch {
      return fileUrl;
    }
  }

  return fileUrl;
};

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
    const data = response.data.data;
    if (data?.fileUrl) {
      data.fileUrl = resolveUploadedFileUrl(data.fileUrl);
    }
    return data;
  },
};
