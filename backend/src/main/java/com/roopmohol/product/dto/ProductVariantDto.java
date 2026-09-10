package com.roopmohol.product.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProductVariantDto {
    private Long id;
    private String variantName;
    private String variantValue;
    private BigDecimal price;
    private Integer stockQuantity;
    private String sku;
    private Boolean isActive;
}
