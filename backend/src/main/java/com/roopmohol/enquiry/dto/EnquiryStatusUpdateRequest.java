package com.roopmohol.enquiry.dto;

import com.roopmohol.enquiry.enums.EnquiryStatus;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EnquiryStatusUpdateRequest {

    @NotNull(message = "Status is required")
    private EnquiryStatus status;

    private String adminNotes;
}
