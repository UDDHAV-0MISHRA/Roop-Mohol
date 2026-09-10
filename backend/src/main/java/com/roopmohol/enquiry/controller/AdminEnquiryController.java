package com.roopmohol.enquiry.controller;

import com.roopmohol.common.dto.ApiResponse;
import com.roopmohol.common.dto.PageResponse;
import com.roopmohol.enquiry.dto.EnquiryResponse;
import com.roopmohol.enquiry.dto.EnquiryStatusUpdateRequest;
import com.roopmohol.enquiry.enums.EnquiryStatus;
import com.roopmohol.enquiry.service.EnquiryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/admin/enquiries")
@RequiredArgsConstructor
public class AdminEnquiryController {

    private final EnquiryService enquiryService;

    @GetMapping
    public ResponseEntity<ApiResponse<PageResponse<EnquiryResponse>>> getEnquiries(
            @RequestParam(required = false) EnquiryStatus status,
            @RequestParam(defaultValue = "0") Integer page,
            @RequestParam(defaultValue = "20") Integer size
    ) {
        return ResponseEntity.ok(ApiResponse.success(
                enquiryService.getEnquiriesAdmin(status, page, size),
                "Admin enquiries retrieved"
        ));
    }

    @GetMapping("/recent")
    public ResponseEntity<ApiResponse<List<EnquiryResponse>>> getRecentEnquiries() {
        return ResponseEntity.ok(ApiResponse.success(enquiryService.getRecentEnquiries(), "Recent enquiries retrieved"));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<EnquiryResponse>> getEnquiryById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(enquiryService.getEnquiryById(id), "Enquiry retrieved"));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<ApiResponse<EnquiryResponse>> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody EnquiryStatusUpdateRequest request
    ) {
        return ResponseEntity.ok(ApiResponse.success(
                enquiryService.updateEnquiryStatus(id, request),
                "Enquiry status updated successfully"
        ));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteEnquiry(@PathVariable Long id) {
        enquiryService.deleteEnquiry(id);
        return ResponseEntity.ok(ApiResponse.success(null, "Enquiry deleted successfully"));
    }
}
