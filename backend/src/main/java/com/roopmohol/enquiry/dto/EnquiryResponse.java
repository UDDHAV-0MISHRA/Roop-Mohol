package com.roopmohol.enquiry.dto;

import com.roopmohol.enquiry.enums.EnquiryStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EnquiryResponse {
    private Long id;
    private String customerName;
    private String phone;
    private String email;
    private String message;
    private Long productId;
    private String productName;
    private String productSlug;
    private String productImageUrl;
    private EnquiryStatus status;
    private String adminNotes;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
