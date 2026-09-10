import { axiosInstance } from '../../../services/api/axiosInstance';
import { ApiResponse } from '../../../types/api';
import { Category, CategoryFormData } from '../../../types/category';

export const categoryService = {
  getCategories: async (): Promise<Category[]> => {
    const response = await axiosInstance.get<ApiResponse<Category[]>>('/categories');
    return response.data.data;
  },

  getCategoryTree: async (): Promise<Category[]> => {
    const response = await axiosInstance.get<ApiResponse<Category[]>>('/categories/tree');
    return response.data.data;
  },

  getCategoryBySlug: async (slug: string): Promise<Category> => {
    const response = await axiosInstance.get<ApiResponse<Category>>(`/categories/slug/${slug}`);
    return response.data.data;
  },

  // Admin
  getAllAdmin: async (): Promise<Category[]> => {
    const response = await axiosInstance.get<ApiResponse<Category[]>>('/admin/categories');
    return response.data.data;
  },

  createCategory: async (data: CategoryFormData): Promise<Category> => {
    const response = await axiosInstance.post<ApiResponse<Category>>('/admin/categories', data);
    return response.data.data;
  },

  updateCategory: async (id: number, data: CategoryFormData): Promise<Category> => {
    const response = await axiosInstance.put<ApiResponse<Category>>(`/admin/categories/${id}`, data);
    return response.data.data;
  },

  deleteCategory: async (id: number): Promise<void> => {
    await axiosInstance.delete<ApiResponse<void>>(`/admin/categories/${id}`);
  },
};
