package com.roopmohol.product.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProductResponse {
    private Long id;
    private String name;
    private String slug;
    private String sku;
    private Long brandId;
    private String brandName;
    private String brandSlug;
    private Long categoryId;
    private String categoryName;
    private String categorySlug;
    private String shortDesc;
    private BigDecimal price;
    private BigDecimal originalPrice;
    private Integer discountPercentage;
    private Integer stockQuantity;
    private Boolean isFeatured;
    private Boolean isTrending;
    private Boolean isNewArrival;
    private Boolean isBestSeller;
    private Boolean isActive;
    private String primaryImageUrl;
    private String secondaryImageUrl;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
