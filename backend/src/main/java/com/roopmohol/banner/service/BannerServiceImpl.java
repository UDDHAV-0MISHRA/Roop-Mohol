package com.roopmohol.banner.service;

import com.roopmohol.banner.dto.BannerRequest;
import com.roopmohol.banner.dto.BannerResponse;
import com.roopmohol.banner.entity.HomepageBanner;
import com.roopmohol.banner.repository.BannerRepository;
import com.roopmohol.common.exception.ResourceNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BannerServiceImpl implements BannerService {

    private final BannerRepository bannerRepository;

    @Override
    @Transactional(readOnly = true)
    public List<BannerResponse> getPublicBanners() {
        return bannerRepository.findByIsActiveTrueOrderByDisplayOrderAsc()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<BannerResponse> getAllBannersAdmin() {
        return bannerRepository.findAllByOrderByDisplayOrderAscIdAsc()
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public BannerResponse createBanner(BannerRequest request) {
        HomepageBanner banner = HomepageBanner.builder()
                .title(request.getTitle().trim())
                .subtitle(request.getSubtitle())
                .desktopImageUrl(request.getDesktopImageUrl())
                .mobileImageUrl(request.getMobileImageUrl())
                .buttonText(request.getButtonText())
                .buttonLink(request.getButtonLink())
                .displayOrder(request.getDisplayOrder() != null ? request.getDisplayOrder() : 0)
                .isActive(request.getIsActive() != null ? request.getIsActive() : true)
                .build();

        HomepageBanner saved = bannerRepository.save(banner);
        return toResponse(saved);
    }

    @Override
    @Transactional
    public BannerResponse updateBanner(Long id, BannerRequest request) {
        HomepageBanner banner = bannerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Banner", "id", id));

        banner.setTitle(request.getTitle().trim());
        banner.setSubtitle(request.getSubtitle());
        banner.setDesktopImageUrl(request.getDesktopImageUrl());
        banner.setMobileImageUrl(request.getMobileImageUrl());
        banner.setButtonText(request.getButtonText());
        banner.setButtonLink(request.getButtonLink());
        if (request.getDisplayOrder() != null) banner.setDisplayOrder(request.getDisplayOrder());
        if (request.getIsActive() != null) banner.setIsActive(request.getIsActive());

        HomepageBanner updated = bannerRepository.save(banner);
        return toResponse(updated);
    }

    @Override
    @Transactional
    public void deleteBanner(Long id) {
        HomepageBanner banner = bannerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Banner", "id", id));
        bannerRepository.delete(banner);
    }

    private BannerResponse toResponse(HomepageBanner banner) {
        return BannerResponse.builder()
                .id(banner.getId())
                .title(banner.getTitle())
                .subtitle(banner.getSubtitle())
                .desktopImageUrl(banner.getDesktopImageUrl())
                .mobileImageUrl(banner.getMobileImageUrl())
                .buttonText(banner.getButtonText())
                .buttonLink(banner.getButtonLink())
                .displayOrder(banner.getDisplayOrder())
                .isActive(banner.getIsActive())
                .createdAt(banner.getCreatedAt())
                .updatedAt(banner.getUpdatedAt())
                .build();
    }
}
