import { axiosInstance } from '../../../services/api/axiosInstance';
import { ApiResponse } from '../../../types/api';
import { HomepageBanner, BannerFormData } from '../../../types/banner';

export const bannerService = {
  getBanners: async (): Promise<HomepageBanner[]> => {
    const response = await axiosInstance.get<ApiResponse<HomepageBanner[]>>('/banners');
    return response.data.data;
  },

  // Admin
  getAllAdmin: async (): Promise<HomepageBanner[]> => {
    const response = await axiosInstance.get<ApiResponse<HomepageBanner[]>>('/admin/banners');
    return response.data.data;
  },

  createBanner: async (data: BannerFormData): Promise<HomepageBanner> => {
    const response = await axiosInstance.post<ApiResponse<HomepageBanner>>('/admin/banners', data);
    return response.data.data;
  },

  updateBanner: async (id: number, data: BannerFormData): Promise<HomepageBanner> => {
    const response = await axiosInstance.put<ApiResponse<HomepageBanner>>(`/admin/banners/${id}`, data);
    return response.data.data;
  },

  deleteBanner: async (id: number): Promise<void> => {
    await axiosInstance.delete<ApiResponse<void>>(`/admin/banners/${id}`);
  },
};
