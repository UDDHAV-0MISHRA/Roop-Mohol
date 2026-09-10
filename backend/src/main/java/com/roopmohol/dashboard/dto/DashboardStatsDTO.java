package com.roopmohol.dashboard.dto;

import com.roopmohol.enquiry.dto.EnquiryResponse;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardStatsDTO {
    private long totalProducts;
    private long activeProducts;
    private long totalCategories;
    private long totalBrands;
    private long totalCollections;
    private long newEnquiries;
    private long contactedEnquiries;
    private long closedEnquiries;
    private long lowStockProducts;
    private List<EnquiryResponse> recentEnquiries;
}
