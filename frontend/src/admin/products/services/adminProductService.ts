import { axiosInstance } from '../../../services/api/axiosInstance';
import { ApiResponse, PageResponse } from '../../../types/api';
import { Product, ProductDetail, ProductFilterParams, ProductFormData } from '../../../types/product';

export const adminProductService = {
  getAllProducts: async (params?: ProductFilterParams): Promise<PageResponse<Product>> => {
    const response = await axiosInstance.get<ApiResponse<PageResponse<Product>>>('/admin/products', {
      params,
    });
    return response.data.data;
  },

  createProduct: async (data: ProductFormData): Promise<ProductDetail> => {
    const response = await axiosInstance.post<ApiResponse<ProductDetail>>('/admin/products', data);
    return response.data.data;
  },

  updateProduct: async (id: number, data: ProductFormData): Promise<ProductDetail> => {
    const response = await axiosInstance.put<ApiResponse<ProductDetail>>(`/admin/products/${id}`, data);
    return response.data.data;
  },

  deleteProduct: async (id: number): Promise<void> => {
    await axiosInstance.delete<ApiResponse<void>>(`/admin/products/${id}`);
  },

  toggleStatus: async (id: number, isActive: boolean): Promise<void> => {
    await axiosInstance.patch<ApiResponse<void>>(`/admin/products/${id}/status`, { isActive });
  },

  uploadImage: async (file: File): Promise<{ fileUrl: string; fileName: string }> => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await axiosInstance.post<ApiResponse<{ fileUrl: string; fileName: string }>>(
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
