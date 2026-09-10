package com.roopmohol.enquiry.service;

import com.roopmohol.common.dto.PageResponse;
import com.roopmohol.enquiry.dto.EnquiryRequest;
import com.roopmohol.enquiry.dto.EnquiryResponse;
import com.roopmohol.enquiry.dto.EnquiryStatusUpdateRequest;
import com.roopmohol.enquiry.enums.EnquiryStatus;

import java.util.List;

public interface EnquiryService {
    EnquiryResponse submitEnquiry(EnquiryRequest request);

    // Admin
    PageResponse<EnquiryResponse> getEnquiriesAdmin(EnquiryStatus status, int page, int size);
    EnquiryResponse getEnquiryById(Long id);
    EnquiryResponse updateEnquiryStatus(Long id, EnquiryStatusUpdateRequest request);
    void deleteEnquiry(Long id);
    List<EnquiryResponse> getRecentEnquiries();
}
