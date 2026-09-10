package com.roopmohol.brand.service;

import com.roopmohol.brand.dto.BrandRequest;
import com.roopmohol.brand.dto.BrandResponse;

import java.util.List;

public interface BrandService {
    List<BrandResponse> getPublicBrands();
    BrandResponse getBrandBySlug(String slug);
    BrandResponse getBrandById(Long id);

    // Admin
    List<BrandResponse> getAllBrandsAdmin();
    BrandResponse createBrand(BrandRequest request);
    BrandResponse updateBrand(Long id, BrandRequest request);
    void deleteBrand(Long id);
}
