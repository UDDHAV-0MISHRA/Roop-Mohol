import { axiosInstance } from '../../../services/api/axiosInstance';
import { ApiResponse } from '../../../types/api';
import { Collection, CollectionFormData } from '../../../types/collection';

export const collectionService = {
  getCollections: async (): Promise<Collection[]> => {
    const response = await axiosInstance.get<ApiResponse<Collection[]>>('/collections');
    return response.data.data;
  },

  getCollectionBySlug: async (slug: string): Promise<Collection> => {
    const response = await axiosInstance.get<ApiResponse<Collection>>(`/collections/slug/${slug}`);
    return response.data.data;
  },

  // Admin
  getAllAdmin: async (): Promise<Collection[]> => {
    const response = await axiosInstance.get<ApiResponse<Collection[]>>('/admin/collections');
    return response.data.data;
  },

  createCollection: async (data: CollectionFormData): Promise<Collection> => {
    const response = await axiosInstance.post<ApiResponse<Collection>>('/admin/collections', data);
    return response.data.data;
  },

  updateCollection: async (id: number, data: CollectionFormData): Promise<Collection> => {
    const response = await axiosInstance.put<ApiResponse<Collection>>(`/admin/collections/${id}`, data);
    return response.data.data;
  },

  deleteCollection: async (id: number): Promise<void> => {
    await axiosInstance.delete<ApiResponse<void>>(`/admin/collections/${id}`);
  },
};
