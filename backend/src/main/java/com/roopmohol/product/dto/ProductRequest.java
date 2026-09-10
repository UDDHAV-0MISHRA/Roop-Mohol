package com.roopmohol.product.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProductRequest {

    @NotBlank(message = "Product name is required")
    private String name;

    private String slug;

    @NotBlank(message = "SKU is required")
    private String sku;

    private Long brandId;
    private Long categoryId;
    private String shortDesc;
    private String description;

    @NotNull(message = "Price is required")
    @Positive(message = "Price must be greater than zero")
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
}
