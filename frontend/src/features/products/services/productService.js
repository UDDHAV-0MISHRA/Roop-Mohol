import { axiosInstance } from '../../../services/api/axiosInstance';

export const productService = {
  getProducts: async (params) => {
    const response = await axiosInstance.get('/products', {
      params,
    });
    return response.data.data;
  },

  getProductBySlug: async (slug) => {
    const response = await axiosInstance.get(`/products/slug/${slug}`);
    return response.data.data;
  },

  getProductById: async (id) => {
    const response = await axiosInstance.get(`/products/${id}`);
    return response.data.data;
  },

  getFeatured: async () => {
    const response = await axiosInstance.get('/products/featured');
    return response.data.data;
  },

  getTrending: async () => {
    const response = await axiosInstance.get('/products/trending');
    return response.data.data;
  },

  getBestSellers: async () => {
    const response = await axiosInstance.get('/products/best-sellers');
    return response.data.data;
  },

  getNewArrivals: async () => {
    const response = await axiosInstance.get('/products/new-arrivals');
    return response.data.data;
  },

  getRelated: async (productId, categoryId, limit = 4) => {
    const response = await axiosInstance.get(`/products/${productId}/related`, {
      params: { categoryId, limit },
    });
    return response.data.data;
  },
};
