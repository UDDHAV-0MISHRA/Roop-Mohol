import { axiosInstance } from '../../../services/api/axiosInstance';
import { ApiResponse, PageResponse } from '../../../types/api';
import { Product, ProductDetail, ProductFilterParams } from '../../../types/product';

export const productService = {
  getProducts: async (params?: ProductFilterParams): Promise<PageResponse<Product>> => {
    const response = await axiosInstance.get<ApiResponse<PageResponse<Product>>>('/products', {
      params,
    });
    return response.data.data;
  },

  getProductBySlug: async (slug: string): Promise<ProductDetail> => {
    const response = await axiosInstance.get<ApiResponse<ProductDetail>>(`/products/slug/${slug}`);
    return response.data.data;
  },

  getProductById: async (id: number): Promise<ProductDetail> => {
    const response = await axiosInstance.get<ApiResponse<ProductDetail>>(`/products/${id}`);
    return response.data.data;
  },

  getFeatured: async (): Promise<Product[]> => {
    const response = await axiosInstance.get<ApiResponse<Product[]>>('/products/featured');
    return response.data.data;
  },

  getTrending: async (): Promise<Product[]> => {
    const response = await axiosInstance.get<ApiResponse<Product[]>>('/products/trending');
    return response.data.data;
  },

  getBestSellers: async (): Promise<Product[]> => {
    const response = await axiosInstance.get<ApiResponse<Product[]>>('/products/best-sellers');
    return response.data.data;
  },

  getNewArrivals: async (): Promise<Product[]> => {
    const response = await axiosInstance.get<ApiResponse<Product[]>>('/products/new-arrivals');
    return response.data.data;
  },

  getRelated: async (productId: number, categoryId?: number, limit = 4): Promise<Product[]> => {
    const response = await axiosInstance.get<ApiResponse<Product[]>>(`/products/${productId}/related`, {
      params: { categoryId, limit },
    });
    return response.data.data;
  },
};
