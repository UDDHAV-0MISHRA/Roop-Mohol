import { axiosInstance } from '../../../services/api/axiosInstance';

export const enquiryService = {
  submitEnquiry: async (data) => {
    const response = await axiosInstance.post('/enquiries', data);
    return response.data.data;
  },

  // Admin
  getEnquiriesAdmin: async (
    status,
    page = 0,
    size = 20
  ) => {
    const response = await axiosInstance.get('/admin/enquiries', {
      params: { status, page, size },
    });
    return response.data.data;
  },

  updateStatus: async (
    id,
    status,
    adminNotes
  ) => {
    const response = await axiosInstance.put(`/admin/enquiries/${id}/status`, {
      status,
      adminNotes,
    });
    return response.data.data;
  },

  deleteEnquiry: async (id) => {
    await axiosInstance.delete(`/admin/enquiries/${id}`);
  },
};
