export type EnquiryStatus = 'NEW' | 'CONTACTED' | 'CLOSED';

export interface ProductEnquiry {
  id: number;
  customerName: string;
  phone: string;
  email?: string;
  message: string;
  productId?: number;
  productName?: string;
  productSlug?: string;
  productImageUrl?: string;
  status: EnquiryStatus;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface EnquiryFormData {
  customerName: string;
  phone: string;
  email?: string;
  message: string;
  productId?: number;
}
