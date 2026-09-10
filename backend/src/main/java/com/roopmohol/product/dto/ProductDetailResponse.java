package com.roopmohol.product.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProductDetailResponse {
    private Long id;
    private String name;
    private String slug;
    private String sku;
    private Long brandId;
    private String brandName;
    private String brandSlug;
    private String brandLogoUrl;
    private Long categoryId;
    private String categoryName;
    private String categorySlug;
    private String shortDesc;
    private String description;
    private BigDecimal price;
    private BigDecimal originalPrice;
    private Integer discountPercentage;
    private Integer stockQuantity;
    private Boolean isFeatured;
    private Boolean isTrending;
    private Boolean isNewArrival;
    private Boolean isBestSeller;
    private Boolean isActive;
    private List<ProductImageDto> images;
    private List<ProductVariantDto> variants;
    private List<ProductFeatureDto> features;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
