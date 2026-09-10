package com.roopmohol.product.dto;

import com.roopmohol.product.enums.FeatureType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ProductFeatureDto {
    private Long id;
    private FeatureType featureType;
    private String featureValue;
    private Integer displayOrder;
}
