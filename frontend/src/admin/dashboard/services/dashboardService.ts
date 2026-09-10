import { axiosInstance } from '../../../services/api/axiosInstance';
import { ApiResponse } from '../../../types/api';
import { ProductEnquiry } from '../../../types/enquiry';

export interface DashboardStats {
  totalProducts: number;
  activeProducts: number;
  totalCategories: number;
  totalBrands: number;
  totalCollections: number;
  newEnquiries: number;
  contactedEnquiries: number;
  closedEnquiries: number;
  lowStockProducts: number;
  recentEnquiries: ProductEnquiry[];
}

export const dashboardService = {
  getStats: async (): Promise<DashboardStats> => {
    const response = await axiosInstance.get<ApiResponse<DashboardStats>>('/admin/dashboard/stats');
    return response.data.data;
  },
};
