package com.roopmohol.enquiry.service;

import com.roopmohol.common.dto.PageResponse;
import com.roopmohol.common.exception.ResourceNotFoundException;
import com.roopmohol.enquiry.dto.EnquiryRequest;
import com.roopmohol.enquiry.dto.EnquiryResponse;
import com.roopmohol.enquiry.dto.EnquiryStatusUpdateRequest;
import com.roopmohol.enquiry.entity.ProductEnquiry;
import com.roopmohol.enquiry.enums.EnquiryStatus;
import com.roopmohol.enquiry.repository.EnquiryRepository;
import com.roopmohol.product.entity.Product;
import com.roopmohol.product.entity.ProductImage;
import com.roopmohol.product.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class EnquiryServiceImpl implements EnquiryService {

    private final EnquiryRepository enquiryRepository;
    private final ProductRepository productRepository;

    @Override
    @Transactional
    public EnquiryResponse submitEnquiry(EnquiryRequest request) {
        Product product = null;
        if (request.getProductId() != null) {
            product = productRepository.findById(request.getProductId()).orElse(null);
        }

        ProductEnquiry enquiry = ProductEnquiry.builder()
                .customerName(request.getCustomerName().trim())
                .phone(request.getPhone().trim())
                .email(request.getEmail() != null ? request.getEmail().trim() : null)
                .message(request.getMessage().trim())
                .product(product)
                .status(EnquiryStatus.NEW)
                .build();

        ProductEnquiry saved = enquiryRepository.save(enquiry);
        return toResponse(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public PageResponse<EnquiryResponse> getEnquiriesAdmin(EnquiryStatus status, int page, int size) {
        Pageable pageable = PageRequest.of(Math.max(0, page), Math.min(Math.max(1, size), 100));
        Page<ProductEnquiry> enquiryPage = (status != null)
                ? enquiryRepository.findByStatusOrderByCreatedAtDesc(status, pageable)
                : enquiryRepository.findAllByOrderByCreatedAtDesc(pageable);

        return PageResponse.from(enquiryPage.map(this::toResponse));
    }

    @Override
    @Transactional(readOnly = true)
    public EnquiryResponse getEnquiryById(Long id) {
        ProductEnquiry enquiry = enquiryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Enquiry", "id", id));
        return toResponse(enquiry);
    }

    @Override
    @Transactional
    public EnquiryResponse updateEnquiryStatus(Long id, EnquiryStatusUpdateRequest request) {
        ProductEnquiry enquiry = enquiryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Enquiry", "id", id));

        enquiry.setStatus(request.getStatus());
        if (request.getAdminNotes() != null) {
            enquiry.setAdminNotes(request.getAdminNotes().trim());
        }

        ProductEnquiry updated = enquiryRepository.save(enquiry);
        return toResponse(updated);
    }

    @Override
    @Transactional
    public void deleteEnquiry(Long id) {
        ProductEnquiry enquiry = enquiryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Enquiry", "id", id));
        enquiryRepository.delete(enquiry);
    }

    @Override
    @Transactional(readOnly = true)
    public List<EnquiryResponse> getRecentEnquiries() {
        return enquiryRepository.findTop5ByOrderByCreatedAtDesc()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    private EnquiryResponse toResponse(ProductEnquiry enquiry) {
        String prodName = null;
        String prodSlug = null;
        String prodImg = null;

        if (enquiry.getProduct() != null) {
            Product p = enquiry.getProduct();
            prodName = p.getName();
            prodSlug = p.getSlug();
            if (p.getImages() != null && !p.getImages().isEmpty()) {
                prodImg = p.getImages().stream()
                        .filter(img -> Boolean.TRUE.equals(img.getIsPrimary()))
                        .findFirst()
                        .map(ProductImage::getImageUrl)
                        .orElse(p.getImages().get(0).getImageUrl());
            }
        }

        return EnquiryResponse.builder()
                .id(enquiry.getId())
                .customerName(enquiry.getCustomerName())
                .phone(enquiry.getPhone())
                .email(enquiry.getEmail())
                .message(enquiry.getMessage())
                .productId(enquiry.getProduct() != null ? enquiry.getProduct().getId() : null)
                .productName(prodName)
                .productSlug(prodSlug)
                .productImageUrl(prodImg)
                .status(enquiry.getStatus())
                .adminNotes(enquiry.getAdminNotes())
                .createdAt(enquiry.getCreatedAt())
                .updatedAt(enquiry.getUpdatedAt())
                .build();
    }
}
