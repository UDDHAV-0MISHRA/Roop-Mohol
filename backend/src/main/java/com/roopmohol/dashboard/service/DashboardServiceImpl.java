package com.roopmohol.dashboard.service;

import com.roopmohol.brand.repository.BrandRepository;
import com.roopmohol.category.repository.CategoryRepository;
import com.roopmohol.collection.repository.CollectionRepository;
import com.roopmohol.dashboard.dto.DashboardStatsDTO;
import com.roopmohol.enquiry.enums.EnquiryStatus;
import com.roopmohol.enquiry.repository.EnquiryRepository;
import com.roopmohol.enquiry.service.EnquiryService;
import com.roopmohol.product.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class DashboardServiceImpl implements DashboardService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final BrandRepository brandRepository;
    private final CollectionRepository collectionRepository;
    private final EnquiryRepository enquiryRepository;
    private final EnquiryService enquiryService;

    @Override
    @Transactional(readOnly = true)
    public DashboardStatsDTO getDashboardStats() {
        return DashboardStatsDTO.builder()
                .totalProducts(productRepository.count())
                .activeProducts(productRepository.countByIsActiveTrue())
                .totalCategories(categoryRepository.count())
                .totalBrands(brandRepository.count())
                .totalCollections(collectionRepository.count())
                .newEnquiries(enquiryRepository.countByStatus(EnquiryStatus.NEW))
                .contactedEnquiries(enquiryRepository.countByStatus(EnquiryStatus.CONTACTED))
                .closedEnquiries(enquiryRepository.countByStatus(EnquiryStatus.CLOSED))
                .lowStockProducts(productRepository.countByStockQuantityLessThanEqual(10))
                .recentEnquiries(enquiryService.getRecentEnquiries())
                .build();
    }
}
