package com.roopmohol.banner.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BannerRequest {
    @NotBlank(message = "Banner title is required")
    private String title;

    private String subtitle;

    @NotBlank(message = "Desktop image URL is required")
    private String desktopImageUrl;

    private String mobileImageUrl;
    private String buttonText;
    private String buttonLink;
    private Integer displayOrder;
    private Boolean isActive;
}
