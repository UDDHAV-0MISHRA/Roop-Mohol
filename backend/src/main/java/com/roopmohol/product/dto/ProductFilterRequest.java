package com.roopmohol.product.dto;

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
public class ProductFilterRequest {
    private String search;
    private String category;
    private Long categoryId;
    private List<String> categories;
    private List<Long> categoryIds;
    private String brand;
    private Long brandId;
    private List<String> brands;
    private List<Long> brandIds;
    private BigDecimal minPrice;
    private BigDecimal maxPrice;
    private Boolean inStock;
    private Boolean featured;
    private Boolean trending;
    private Boolean newArrival;
    private Boolean bestSeller;
    private String sort; // priceAsc, priceDesc, newest, nameAsc, bestSeller
    @Builder.Default
    private Integer page = 0;
    @Builder.Default
    private Integer size = 20;
}
