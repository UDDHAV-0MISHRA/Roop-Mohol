import { axiosInstance } from '../../../services/api/axiosInstance';
import { ApiResponse } from '../../../types/api';
import { Brand, BrandFormData } from '../../../types/brand';

export const brandService = {
  getBrands: async (): Promise<Brand[]> => {
    const response = await axiosInstance.get<ApiResponse<Brand[]>>('/brands');
    return response.data.data;
  },

  getBrandBySlug: async (slug: string): Promise<Brand> => {
    const response = await axiosInstance.get<ApiResponse<Brand>>(`/brands/slug/${slug}`);
    return response.data.data;
  },

  // Admin
  getAllAdmin: async (): Promise<Brand[]> => {
    const response = await axiosInstance.get<ApiResponse<Brand[]>>('/admin/brands');
    return response.data.data;
  },

  createBrand: async (data: BrandFormData): Promise<Brand> => {
    const response = await axiosInstance.post<ApiResponse<Brand>>('/admin/brands', data);
    return response.data.data;
  },

  updateBrand: async (id: number, data: BrandFormData): Promise<Brand> => {
    const response = await axiosInstance.put<ApiResponse<Brand>>(`/admin/brands/${id}`, data);
    return response.data.data;
  },

  deleteBrand: async (id: number): Promise<void> => {
    await axiosInstance.delete<ApiResponse<void>>(`/admin/brands/${id}`);
  },
};
