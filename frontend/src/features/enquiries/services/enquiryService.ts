import { axiosInstance } from '../../../services/api/axiosInstance';
import { ApiResponse, PageResponse } from '../../../types/api';
import { ProductEnquiry, EnquiryFormData, EnquiryStatus } from '../../../types/enquiry';

export const enquiryService = {
  submitEnquiry: async (data: EnquiryFormData): Promise<ProductEnquiry> => {
    const response = await axiosInstance.post<ApiResponse<ProductEnquiry>>('/enquiries', data);
    return response.data.data;
  },

  // Admin
  getEnquiriesAdmin: async (
    status?: EnquiryStatus,
    page = 0,
    size = 20
  ): Promise<PageResponse<ProductEnquiry>> => {
    const response = await axiosInstance.get<ApiResponse<PageResponse<ProductEnquiry>>>('/admin/enquiries', {
      params: { status, page, size },
    });
    return response.data.data;
  },

  updateStatus: async (
    id: number,
    status: EnquiryStatus,
    adminNotes?: string
  ): Promise<ProductEnquiry> => {
    const response = await axiosInstance.put<ApiResponse<ProductEnquiry>>(`/admin/enquiries/${id}/status`, {
      status,
      adminNotes,
    });
    return response.data.data;
  },

  deleteEnquiry: async (id: number): Promise<void> => {
    await axiosInstance.delete<ApiResponse<void>>(`/admin/enquiries/${id}`);
  },
};
