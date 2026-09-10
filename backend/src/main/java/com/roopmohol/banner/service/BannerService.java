package com.roopmohol.banner.service;

import com.roopmohol.banner.dto.BannerRequest;
import com.roopmohol.banner.dto.BannerResponse;

import java.util.List;

public interface BannerService {
    List<BannerResponse> getPublicBanners();

    // Admin
    List<BannerResponse> getAllBannersAdmin();
    BannerResponse createBanner(BannerRequest request);
    BannerResponse updateBanner(Long id, BannerRequest request);
    void deleteBanner(Long id);
}
